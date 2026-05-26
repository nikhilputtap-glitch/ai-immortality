'use client';
import { useState } from 'react';

const emotionData = [
  { day: 'Mon', happy: 80, sad: 20, angry: 10, calm: 70 },
  { day: 'Tue', happy: 60, sad: 40, angry: 30, calm: 50 },
  { day: 'Wed', happy: 90, sad: 10, angry: 5, calm: 85 },
  { day: 'Thu', happy: 40, sad: 60, angry: 50, calm: 30 },
  { day: 'Fri', happy: 75, sad: 25, angry: 15, calm: 80 },
  { day: 'Sat', happy: 95, sad: 5, angry: 5, calm: 90 },
  { day: 'Sun', happy: 85, sad: 15, angry: 10, calm: 75 },
];

const emotions = [
  { key: 'happy', label: '😊 Happy', color: '#00d4ff' },
  { key: 'sad', label: '😢 Sad', color: '#a855f7' },
  { key: 'angry', label: '😠 Angry', color: '#ff2d78' },
  { key: 'calm', label: '😌 Calm', color: '#00ff88' },
];

const insights = [
  { icon: '📈', title: 'Happiest Day', value: 'Saturday', desc: '95% happiness score' },
  { icon: '😰', title: 'Hardest Day', value: 'Thursday', desc: 'High stress detected' },
  { icon: '🧘', title: 'Average Calm', value: '68%', desc: 'Good overall balance' },
  { icon: '⚡', title: 'Energy Level', value: 'High', desc: 'Most days positive' },
];

export default function Emotions() {
  const [active, setActive] = useState('happy');
  const activeEmotion = emotions.find(e => e.key === active)!;
  const maxVal = Math.max(...emotionData.map(d => d[active as keyof typeof d] as number));

  return (
    <main style={{ minHeight: '100vh', background: '#020408', color: '#e0f4ff', fontFamily: 'sans-serif', padding: '40px 20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <a href="/" style={{ color: '#4a7a9b', fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '2px' }}>← BACK</a>
          <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: '900', color: '#00d4ff', marginTop: '16px', letterSpacing: '2px' }}>
            ❤️ EMOTION DASHBOARD
          </h1>
          <p style={{ color: '#4a7a9b', marginTop: '8px' }}>Your emotional patterns — tracked and analyzed</p>
        </div>

        {/* Emotion Selector */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
          {emotions.map(e => (
            <button key={e.key} onClick={() => setActive(e.key)}
              style={{ padding: '10px 20px', borderRadius: '24px', border: `1px solid ${active === e.key ? e.color : '#0a3d5c'}`, background: active === e.key ? `${e.color}22` : 'transparent', color: active === e.key ? e.color : '#4a7a9b', cursor: 'pointer', fontSize: '0.85rem', fontWeight: active === e.key ? 'bold' : 'normal', transition: 'all 0.3s' }}>
              {e.label}
            </button>
          ))}
        </div>

        {/* Bar Chart */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid #0a3d5c', borderRadius: '16px', padding: '28px', marginBottom: '24px' }}>
          <h2 style={{ color: activeEmotion.color, fontSize: '0.85rem', letterSpacing: '3px', marginBottom: '24px' }}>
            {activeEmotion.label} — WEEKLY TREND
          </h2>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '160px' }}>
            {emotionData.map((d) => {
              const val = d[active as keyof typeof d] as number;
              const height = (val / 100) * 140;
              return (
                <div key={d.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                  <div style={{ fontSize: '0.65rem', color: activeEmotion.color }}>{val}%</div>
                  <div style={{ width: '100%', height: `${height}px`, background: val === maxVal ? activeEmotion.color : `${activeEmotion.color}44`, borderRadius: '6px 6px 0 0', transition: 'all 0.5s', minHeight: '4px' }} />
                  <div style={{ fontSize: '0.7rem', color: '#4a7a9b' }}>{d.day}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Insights Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          {insights.map(ins => (
            <div key={ins.title} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid #0a3d5c', borderRadius: '12px', padding: '20px' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{ins.icon}</div>
              <div style={{ color: '#4a7a9b', fontSize: '0.7rem', letterSpacing: '1px', marginBottom: '4px' }}>{ins.title}</div>
              <div style={{ color: '#00d4ff', fontSize: '1.2rem', fontWeight: '900', marginBottom: '4px' }}>{ins.value}</div>
              <div style={{ color: '#4a7a9b', fontSize: '0.75rem' }}>{ins.desc}</div>
            </div>
          ))}
        </div>

        {/* Emotion Summary */}
        <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid #0a3d5c', borderRadius: '16px', padding: '24px' }}>
          <h2 style={{ color: '#ffffff', fontSize: '0.85rem', letterSpacing: '3px', marginBottom: '20px' }}>WEEKLY SUMMARY</h2>
          {emotions.map(e => {
            const avg = Math.round(emotionData.reduce((sum, d) => sum + (d[e.key as keyof typeof d] as number), 0) / emotionData.length);
            return (
              <div key={e.key} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: e.color, fontSize: '0.8rem' }}>{e.label}</span>
                  <span style={{ color: e.color, fontSize: '0.8rem', fontWeight: 'bold' }}>{avg}%</span>
                </div>
                <div style={{ height: '6px', background: '#0a3d5c', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${avg}%`, background: e.color, borderRadius: '3px', transition: 'width 1s ease' }} />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </main>
  );
}