'use client';
import { useState } from 'react';

export default function Upload() {
  const [memories, setMemories] = useState<{type: string; content: string; time: string}[]>([]);
  const [input, setInput] = useState('');
  const [label, setLabel] = useState('');

  const addMemory = () => {
    if (!input.trim()) return;
    setMemories([...memories, {
      type: label || 'Note',
      content: input,
      time: new Date().toLocaleString()
    }]);
    setInput('');
    setLabel('');
  };

  return (
    <main style={{ minHeight: '100vh', background: '#020408', color: '#e0f4ff', fontFamily: 'sans-serif', padding: '40px 20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '40px' }}>
          <a href="/" style={{ color: '#4a7a9b', fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '2px' }}>← BACK</a>
          <h1 style={{ fontSize: '2rem', fontWeight: '900', color: '#00d4ff', marginTop: '16px', letterSpacing: '2px' }}>
            📥 MEMORY UPLOAD
          </h1>
          <p style={{ color: '#4a7a9b', marginTop: '8px' }}>Add your memories, thoughts, and experiences</p>
        </div>
        <div style={{ background: 'rgba(0,212,255,0.03)', border: '1px solid #0a3d5c', borderRadius: '12px', padding: '28px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' }}>
            {['Note', 'Journal', 'Idea', 'Memory', 'Dream'].map(type => (
              <button key={type} onClick={() => setLabel(type)}
                style={{ padding: '6px 16px', borderRadius: '20px', border: `1px solid ${label === type ? '#00d4ff' : '#0a3d5c'}`, background: label === type ? 'rgba(0,212,255,0.15)' : 'transparent', color: label === type ? '#00d4ff' : '#4a7a9b', cursor: 'pointer', fontSize: '0.8rem' }}>
                {type}
              </button>
            ))}
          </div>
          <textarea value={input} onChange={e => setInput(e.target.value)}
            placeholder="Type your memory here..."
            style={{ width: '100%', minHeight: '120px', background: 'rgba(255,255,255,0.03)', border: '1px solid #0a3d5c', borderRadius: '8px', padding: '16px', color: '#e0f4ff', fontSize: '0.95rem', resize: 'vertical', outline: 'none', boxSizing: 'border-box' }}
          />
          <button onClick={addMemory}
            style={{ marginTop: '16px', background: '#00d4ff', color: '#000', padding: '12px 32px', borderRadius: '8px', border: 'none', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}>
            + ADD MEMORY
          </button>
        </div>
        {memories.length > 0 ? (
          <div>
            <h2 style={{ color: '#ffffff', fontSize: '1rem', letterSpacing: '3px', marginBottom: '16px' }}>STORED MEMORIES ({memories.length})</h2>
            {memories.map((m, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid #0a3d5c', borderRadius: '10px', padding: '20px', marginBottom: '12px', borderLeft: '3px solid #00d4ff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: '#00d4ff', fontSize: '0.75rem', fontWeight: 'bold' }}>{m.type}</span>
                  <span style={{ color: '#4a7a9b', fontSize: '0.7rem' }}>{m.time}</span>
                </div>
                <p style={{ color: '#e0f4ff', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>{m.content}</p>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#4a7a9b' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🧠</div>
            <p style={{ letterSpacing: '2px', fontSize: '0.85rem' }}>NO MEMORIES YET — ADD YOUR FIRST ONE!</p>
          </div>
        )}
      </div>
    </main>
  );
}