'use client';
import { useState } from 'react';

const memories = [
  { date: 'Jan 2024', type: 'Memory', content: 'Started learning web development', emoji: '💻' },
  { date: 'Mar 2024', type: 'Idea', content: 'Got idea for AI project during college fest', emoji: '💡' },
  { date: 'May 2024', type: 'Journal', content: 'Best day ever — won hackathon with team!', emoji: '🏆' },
  { date: 'Aug 2024', type: 'Dream', content: 'Dreamed about building a startup someday', emoji: '🌌' },
  { date: 'Dec 2024', type: 'Note', content: 'Decided to build AI Immortality platform', emoji: '⚡' },
  { date: 'May 2026', type: 'Memory', content: 'Actually building it — this is real!', emoji: '🚀' },
];

export default function Timeline() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <main style={{ minHeight: '100vh', background: '#020408', color: '#e0f4ff', fontFamily: 'sans-serif', padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '50px' }}>
          <a href="/" style={{ color: '#4a7a9b', fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '2px' }}>← BACK</a>
          <h1 style={{ fontSize: '2rem', fontWeight: '900', color: '#00d4ff', marginTop: '16px', letterSpacing: '2px' }}>
            📅 LIFE TIMELINE
          </h1>
          <p style={{ color: '#4a7a9b', marginTop: '8px' }}>Every moment of your life, forever preserved</p>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>

          {/* Vertical line */}
          <div style={{ position: 'absolute', left: '20px', top: '0', bottom: '0', width: '2px', background: 'linear-gradient(to bottom, #00d4ff, #a855f7)', opacity: 0.3 }} />

          {memories.map((m, i) => (
            <div
              key={i}
              onClick={() => setSelected(selected === i ? null : i)}
              style={{ display: 'flex', gap: '24px', marginBottom: '32px', cursor: 'pointer', position: 'relative' }}
            >
              {/* Dot */}
              <div style={{
                width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0,
                background: selected === i ? 'rgba(0,212,255,0.3)' : 'rgba(0,212,255,0.1)',
                border: `2px solid ${selected === i ? '#00d4ff' : '#0a3d5c'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem', transition: 'all 0.3s', zIndex: 1
              }}>
                {m.emoji}
              </div>

              {/* Content */}
              <div style={{
                flex: 1, background: selected === i ? 'rgba(0,212,255,0.05)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${selected === i ? '#00d4ff' : '#0a3d5c'}`,
                borderRadius: '12px', padding: '16px 20px', transition: 'all 0.3s'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ color: '#00d4ff', fontSize: '0.7rem', fontWeight: 'bold', letterSpacing: '2px' }}>{m.type}</span>
                  <span style={{ color: '#4a7a9b', fontSize: '0.7rem' }}>{m.date}</span>
                </div>
                <p style={{ color: '#e0f4ff', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>{m.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '40px', flexWrap: 'wrap' }}>
          {[['6', 'Total Memories'], ['3', 'Memory Types'], ['2024-2026', 'Time Span']].map(([num, label]) => (
            <div key={label} style={{ flex: 1, minWidth: '120px', background: 'rgba(255,255,255,0.02)', border: '1px solid #0a3d5c', borderRadius: '10px', padding: '16px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#00d4ff' }}>{num}</div>
              <div style={{ fontSize: '0.7rem', color: '#4a7a9b', letterSpacing: '1px', marginTop: '4px' }}>{label}</div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
