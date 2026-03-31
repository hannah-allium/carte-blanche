import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, archetype, scores } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const CONVERTKIT_API_KEY = process.env.CONVERTKIT_API_KEY;
    const CONVERTKIT_FORM_ID = process.env.CONVERTKIT_FORM_ID;

    if (!CONVERTKIT_API_KEY || !CONVERTKIT_FORM_ID) {
      console.error('ConvertKit credentials not configured');
      // Still return success to not block the user
      return NextResponse.json({ success: true });
    }

    // Try V4 API if using kit_ prefix key, otherwise use V3
    const isV4Key = CONVERTKIT_API_KEY.startsWith('kit_');

    let response;

    if (isV4Key) {
      // V4 API: First create/upsert the subscriber, then add to form
      // Step 1: Create subscriber (upsert - creates or updates)
      const createResponse = await fetch(
        'https://api.kit.com/v4/subscribers',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Kit-Api-Key': CONVERTKIT_API_KEY,
          },
          body: JSON.stringify({
            email_address: email,
            state: 'active',
            fields: {
              archetype: archetype || '',
            },
          }),
        }
      );

      const createData = await createResponse.json().catch(() => ({}));
      console.log('V4 create subscriber response:', createResponse.status, createData);

      if (!createResponse.ok) {
        console.error('V4 create subscriber failed:', createResponse.status, createData);
        return NextResponse.json({ success: true, debug: { step: 'create', status: createResponse.status, error: createData } });
      }

      // Step 2: Add subscriber to form
      response = await fetch(
        `https://api.kit.com/v4/forms/${CONVERTKIT_FORM_ID}/subscribers`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Kit-Api-Key': CONVERTKIT_API_KEY,
          },
          body: JSON.stringify({
            email_address: email,
          }),
        }
      );
    } else {
      // V3 API uses api_key in body
      response = await fetch(
        `https://api.convertkit.com/v3/forms/${CONVERTKIT_FORM_ID}/subscribe`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            api_key: CONVERTKIT_API_KEY,
            email,
            fields: {
              archetype: archetype || '',
              scores: scores ? JSON.stringify(scores) : '',
            },
          }),
        }
      );
    }

    const responseData = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error('ConvertKit API error:', response.status, responseData);
      // Still return success to not block the user
      return NextResponse.json({ success: true, debug: { status: response.status, error: responseData } });
    }

    console.log('ConvertKit subscription successful:', responseData);
    return NextResponse.json({ success: true, subscription: responseData });
  } catch (error) {
    console.error('Subscribe error:', error);
    // Return success anyway to not block the user experience
    return NextResponse.json({ success: true });
  }
}
