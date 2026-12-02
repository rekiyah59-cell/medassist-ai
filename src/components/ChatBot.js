import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Bot, User } from 'lucide-react';

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I'm your MediAssist AI. Ask me anything about symptoms, diet, or general health topics. ⚠️ I'm not a substitute for professional medical advice."
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setError('');
    const userMsg = { sender: 'user', text: trimmed };
    const historyForApi = messages.filter((m) => m.sender !== 'system');

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // ---medassist-ai-production-cf6c4c5d.up.railway.app
      // Replace the URL below with the one Railway gave you. 
      // Make sure it ends with /api/chat (no trailing slashes before it).
      const backendUrl = 'https://YOUR-RAILWAY-URL.up.railway.app/api/chat'; 
      
      const res = await fetch(backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, history: historyForApi })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Request failed');
      }

      const data = await res.json();
      setMessages((prev) => [...prev, { sender: 'bot', text: data.reply }]);
    } catch (err) {
      setError(err.message || 'Could not reach the AI. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 150px)', maxWidth: '900px', margin: '0 auto', background: 'white', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
      
      {/* Header */}
      <div style={{ padding: '20px', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '12px', background: '#f8fafc' }}>
        <div style={{ background: '#0d9488', padding: '8px', borderRadius: '50%' }}>
          <Bot size={24} color="white" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.2rem', margin: 0, color: '#0f172a' }}>AI Health Assistant</h2>
          <p style={{ margin: 0, fontSize: '0.85rem', color: '#0d9488', fontWeight: '500' }}>Online</p>
        </div>
      </div>

      {/* Chat Window */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', background: '#ffffff' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: '10px' }}>
            
            {/* Avatar */}
            <div style={{ background: msg.sender === 'user' ? '#0f172a' : '#0d9488', padding: '8px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {msg.sender === 'user' ? <User size={16} color="white" /> : <Bot size={16} color="white" />}
            </div>

            {/* Message Bubble */}
            <div style={{
              maxWidth: '75%',
              padding: '12px 16px',
              borderRadius: msg.sender === 'user' ? '16px 16px 0 16px' : '16px 16px 16px 0',
              background: msg.sender === 'user' ? '#0d9488' : '#f1f5f9',
              color: msg.sender === 'user' ? 'white' : '#1e293b',
              fontSize: '0.95rem',
              lineHeight: '1.5',
              whiteSpace: 'pre-wrap'
            }}>
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: '10px' }}>
            <div style={{ background: '#0d9488', padding: '8px', borderRadius: '50%' }}><Bot size={16} color="white" /></div>
            <div style={{ background: '#f1f5f9', padding: '12px 16px', borderRadius: '16px 16px 16px 0', color: '#64748b', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Loader2 size={16} className="spin" /> Thinking...
            </div>
          </div>
        )}

        {error && <div style={{ textAlign: 'center', color: '#dc2626', fontSize: '0.85rem', background: '#fef2f2', padding: '10px', borderRadius: '8px' }}>{error}</div>}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{ padding: '20px', borderTop: '1px solid #e2e8f0', background: '#f8fafc' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your health question here..."
            disabled={loading}
            style={{ flex: 1, padding: '14px 20px', borderRadius: '30px', border: '1px solid #cbd5e1', fontSize: '1rem', outline: 'none' }}
          />
          <button 
            onClick={sendMessage} 
            disabled={loading || !input.trim()}
            style={{ background: '#0d9488', color: 'white', border: 'none', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: loading || !input.trim() ? 'not-allowed' : 'pointer', opacity: loading || !input.trim() ? 0.5 : 1 }}
          >
            <Send size={20} />
          </button>
        </div>
        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#94a3b8', marginTop: '10px' }}>
          ⚠️ AI can make mistakes. Always consult a healthcare professional.
        </p>
      </div>
    </div>
  );
};

export default ChatBot;