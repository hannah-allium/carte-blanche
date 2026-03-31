'use client';

import { useState } from 'react';
import html2canvas from 'html2canvas';
import { archetypes } from '@/data/archetypes';
import { ArchetypeSymbol } from '@/components/ArchetypeSymbol';
import { ArchetypeKey } from '@/data/cards';

export default function GenerateImagesPage() {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<string[]>([]);

  const generateAll = async () => {
    setGenerating(true);
    setGenerated([]);

    const keys: ArchetypeKey[] = ['architect', 'narrator', 'conductor', 'cartographer', 'alchemist'];

    for (const key of keys) {
      const element = document.getElementById(`card-${key}`);
      if (!element) continue;

      const canvas = await html2canvas(element, {
        backgroundColor: '#0A0A0F',
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((b) => {
          if (b) resolve(b);
          else reject(new Error('Failed to create blob'));
        }, 'image/png', 1.0);
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `carte-blanche-${key}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setGenerated(prev => [...prev, key]);
      await new Promise(r => setTimeout(r, 500)); // Small delay between downloads
    }

    setGenerating(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl text-white mb-4">Generate Share Images</h1>

        <button
          onClick={generateAll}
          disabled={generating}
          className="bg-[#2B7CFF] text-white px-6 py-3 rounded-lg mb-8 disabled:opacity-50"
        >
          {generating ? `Generating... (${generated.length}/5)` : 'Download All 5 Images'}
        </button>

        <div className="grid gap-8">
          {(Object.keys(archetypes) as ArchetypeKey[]).map((key) => {
            const archetype = archetypes[key];
            return (
              <div key={key} className="flex gap-4 items-start">
                <div
                  id={`card-${key}`}
                  style={{
                    width: '540px',
                    height: '960px',
                    backgroundColor: '#0A0A0F',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '60px',
                    fontFamily: 'Georgia, serif',
                    letterSpacing: '0.02em',
                    wordSpacing: '0.1em',
                    flexShrink: 0,
                  }}
                >
                  <p style={{
                    fontSize: '20px',
                    color: '#8A8A9A',
                    marginBottom: '50px',
                    letterSpacing: '0.15em',
                    textTransform: 'lowercase',
                  }}>
                    my carte blanche
                  </p>
                  <ArchetypeSymbol archetype={key} size={180} animate={false} />
                  <h2 style={{
                    fontSize: '42px',
                    color: '#FFFBF3',
                    marginTop: '50px',
                    marginBottom: '24px',
                    textAlign: 'center',
                    fontWeight: 'normal',
                    lineHeight: '1.2',
                  }}>
                    {archetype.name}
                  </h2>
                  <p style={{
                    fontSize: '22px',
                    color: '#2B7CFF',
                    fontStyle: 'italic',
                    textAlign: 'center',
                    marginBottom: '80px',
                    maxWidth: '420px',
                    lineHeight: '1.5',
                    padding: '0 20px',
                  }}>
                    &ldquo;{archetype.tagline}&rdquo;
                  </p>
                  <p style={{
                    fontSize: '16px',
                    color: '#6A6A7A',
                    letterSpacing: '0.05em',
                  }}>
                    carteblanche.careerhannah.com
                  </p>
                </div>
                <div className="text-white">
                  <p className="text-lg font-bold">{archetype.name}</p>
                  <p className="text-sm text-gray-400">
                    {generated.includes(key) ? '✓ Downloaded' : 'Ready'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
