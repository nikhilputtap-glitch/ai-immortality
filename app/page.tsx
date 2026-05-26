'use client';
import { useState } from 'react';

export default function Home() {
  const [hovered, setHovered] = useState<string | null>(null);

  const features = [
    { icon: '🧠', title: 'Memory Engine', desc: 'Upload notes, chats, journals — AI stores everything semantically' },
    { icon: '🎭', title: 'Personality Clone', desc: 'AI learns your tone, humor, style and replies exactly like you' },
    { icon: '🔊', title: 'Voice Clone', desc: 'Upload voice samples — AI speaks in your exact voice' },
    { icon: '🔍', title: 'Semantic Search', desc: 'Search any memory intelligently' },
    { icon: '📅', title: 'Life Timeline', desc: 'Your entire life as a beautiful visual timeline' },
    { icon: '✨', title: 'AI Reflection', desc: 'Life insights, habit analysis and emotional trends' },
  ];

  return (
    <main style={{ minHeight: '100vh', background: '#020408', color: '#e0f4ff', fontFamily: 'sans-serif' }}>

      {/* NAV */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #0a3d5c', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ color: '#00d4ff', fontSize: '1rem', fontWeight: 'bold', letterSpacing: '2px' }}>⚡ AI IMMORTALITY</div>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {[['Features', '#features'], ['Timeline', '/timeline'], ['Chat', '/chat'],, ['Emotions', '/emotions']].map(([label, href]) => (
            <a key={label} href={href} style={{ color: '#4a7a9b', cursor: 'pointer', fontSize: '0.85rem', letterSpacing: '1px', textDecoration: 'none' }}>{label}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ textAlign: 'center', padding: 'clamp(40px, 10vw, 100px) 20px 60px' }}>
        <div style={{ fontSize: '0.7rem', letterSpacing: '4px', color: '#a855f7', marginBottom: '20px' }}>// NEXT GENERATION AI PLATFORM</div>
        <h1 style={{ fontSize: 'clamp(1.8rem, 8vw, 4rem)', fontWeight: '900', letterSpacing: '2px', lineHeight: 1.1, marginBottom: '24px' }}>
          <span style={{ color: '#00d4ff' }}>DIGITAL</span>{' '}
          <span style={{ color: '#ffffff' }}>IMMORTALITY</span>
        </h1>
        <p style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)', color: '#4a7a9b', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.7 }}>
          A digital version of you that never forgets. Your memories, voice, personality — alive forever.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/upload" style={{ textDecoration: 'none' }}>
            <button style={{ background: '#00d4ff', color: '#000', padding: '14px 32px', borderRadius: '8px', border: 'none', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>
              🚀 Get Started
            </button>
          </a>
          <a href="/chat" style={{ textDecoration: 'none' }}>
            <button style={{ background: 'transparent', color: '#00d4ff', padding: '14px 32px', borderRadius: '8px', border: '1px solid #00d4ff', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>
              💬 Try Chat
            </button>
          </a>
        </div>
      </section>

      {/* STATS */}
      <section style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(20px, 5vw, 60px)', padding: '30px 20px', borderTop: '1px solid #0a3d5c', borderBottom: '1px solid #0a3d5c', flexWrap: 'wrap' }}>
        {[['∞', 'Memories Stored'], ['100%', 'Your Personality'], ['0%', 'Forgotten'], ['Forever', 'Alive']].map(([num, label]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(1.2rem, 4vw, 2rem)', fontWeight: '900', color: '#00d4ff' }}>{num}</div>
            <div style={{ fontSize: '0.7rem', color: '#4a7a9b', letterSpacing: '2px', marginTop: '4px' }}>{label}</div>
          </div>
        ))}
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: 'clamp(40px, 8vw, 80px) 20px', maxWidth: '1100px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.2rem, 4vw, 1.8rem)', fontWeight: '900', color: '#ffffff', marginBottom: '12px', letterSpacing: '2px' }}>CORE FEATURES</h2>
        <p style={{ textAlign: 'center', color: '#4a7a9b', marginBottom: '40px', fontSize: '0.9rem' }}>Everything needed to build your digital soul</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          {features.map((f) => (
            <div key={f.title} onMouseEnter={() => setHovered(f.title)} onMouseLeave={() => setHovered(null)}
              style={{ background: hovered === f.title ? 'rgba(0,212,255,0.08)' : 'rgba(255,255,255,0.02)', border: `1px solid ${hovered === f.title ? '#00d4ff' : '#0a3d5c'}`, borderRadius: '12px', padding: '24px', cursor: 'pointer', transition: 'all 0.3s ease' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '10px' }}>{f.icon}</div>
              <h3 style={{ color: '#00d4ff', fontWeight: '700', marginBottom: '8px' }}>{f.title}</h3>
              <p style={{ color: '#4a7a9b', fontSize: '0.85rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: 'center', padding: 'clamp(40px, 8vw, 80px) 20px', background: 'rgba(0,212,255,0.03)', borderTop: '1px solid #0a3d5c' }}>
        <h2 style={{ fontSize: 'clamp(1.2rem, 4vw, 2rem)', fontWeight: '900', color: '#ffffff', marginBottom: '16px' }}>
          Ready to become <span style={{ color: '#00d4ff' }}>immortal?</span>
        </h2>
        <p style={{ color: '#4a7a9b', marginBottom: '32px', fontSize: '0.9rem' }}>Join the future of human memory preservation</p>
        <a href="/upload" style={{ textDecoration: 'none' }}>
          <button style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7)', color: '#000', padding: '16px 40px', borderRadius: '8px', border: 'none', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>
            ⚡ Start Your Digital Legacy
          </button>
        </a>
      </section>

      {/* FOOTER */}
      <footer style={{ textAlign: 'center', padding: '20px', borderTop: '1px solid #0a3d5c', color: '#4a7a9b', fontSize: '0.7rem', letterSpacing: '2px' }}>
        ⚡ AI IMMORTALITY PLATFORM — YOUR SOUL, FOREVER
      </footer>

    </main>
  );
}