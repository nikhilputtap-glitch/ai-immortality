'use client';
import { useState } from 'react';

export default function Chat() {
  const [messages, setMessages] = useState<{role: string; content: string}[]>([
    { role: 'ai', content: "Hello! I am your digital clone. Ask me anything!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: input })
    });
    const data = await res.json();
    setMessages(prev => [...prev, { role: 'ai', content: data.reply }]);
    setLoading(false);
  };

  return (
    <main style={{ minHeight: '100vh', background: '#020408', color: '#e0f4ff', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '20px 40px', borderBottom: '1px solid #0a3d5c', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <a href="/" style={{ color: '#4a7a9b', textDecoration: 'none', fontSize: '0.8rem' }}>← BACK</a>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(0,212,255,0.2)', border: '2px solid #00d4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>⚡</div>
        <div>
          <div style={{ color: '#00d4ff', fontWeight: 'bold', letterSpacing: '2px', fontSize: '0.9rem' }}>YOUR DIGITAL CLONE</div>
          <div style={{ color: '#4a7a9b', fontSize: '0.7rem' }}>● Online — Ready to talk</div>
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 40px', display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px', width: '100%', margin: '0 auto' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{ maxWidth: '70%', padding: '14px 18px', borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px', background: msg.role === 'user' ? 'rgba(0,212,255,0.15)' : 'rgba(168,85,247,0.1)', border: `1px solid ${msg.role === 'user' ? '#00d4ff' : '#a855f7'}`, color: '#e0f4ff', fontSize: '0.9rem', lineHeight: '1.6' }}>
              {msg.role === 'ai' && <div style={{ color: '#a855f7', fontSize: '0.65rem', letterSpacing: '2px', marginBottom: '6px' }}>⚡ DIGITAL CLONE</div>}
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ padding: '14px 18px', borderRadius: '18px 18px 18px 4px', background: 'rgba(168,85,247,0.1)', border: '1px solid #a855f7', color: '#a855f7', fontSize: '0.85rem' }}>
              ⚡ Thinking...
            </div>
          </div>
        )}
      </div>
      <div style={{ padding: '20px 40px', borderTop: '1px solid #0a3d5c', maxWidth: '800px', width: '100%', margin: '0 auto', display: 'flex', gap: '12px' }}>
        <input suppressHydrationWarning value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Talk to your digital clone..." style={{ flex: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid #0a3d5c', borderRadius: '8px', padding: '14px 18px', color: '#e0f4ff', fontSize: '0.95rem', outline: 'none' }} />
        <button suppressHydrationWarning onClick={sendMessage} style={{ background: '#00d4ff', color: '#000', padding: '14px 28px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}>SEND →</button>
      </div>
    </main>
  );
}