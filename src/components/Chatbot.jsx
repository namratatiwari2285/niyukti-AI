import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Sparkles, RefreshCw } from 'lucide-react';

const API_KEY = "AIzaSyBRnGenaZnFc-a52GwI7O8dOJw6GsPh3vc";

// Models to try in order (REST API - no SDK version issues)
const MODELS = [
  "gemini-1.5-flash",
  "gemini-1.5-flash-latest",
  "gemini-1.5-pro",
  "gemini-pro",
];

const SYSTEM_CONTEXT = `You are Niyukti AI, a friendly expert career assistant for engineering students in India.
You help with resume tips, interview prep, DSA, company-specific advice, job applications, and skill building.
Keep answers concise (3-4 sentences max), friendly, and practical. Use bullet points when listing items.`;

// Direct REST API call — bypasses SDK version issues completely
async function callGeminiAPI(userMessage, history) {
  const formattedHistory = history
    .filter(m => !m.isError)
    .map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));

  const body = {
    contents: [
      // Inject system context as first user/model turn
      { role: 'user', parts: [{ text: SYSTEM_CONTEXT }] },
      { role: 'model', parts: [{ text: 'Understood! I am Niyukti AI, your career assistant. How can I help you today?' }] },
      ...formattedHistory,
      { role: 'user', parts: [{ text: userMessage }] },
    ],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 600,
    },
  };

  for (const model of MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errData = await res.json();
        console.warn(`Model ${model} HTTP error:`, errData?.error?.message);
        continue; // Try next model
      }

      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) {
        console.log(`✅ Response from: ${model}`);
        return { text, model };
      }
    } catch (err) {
      console.warn(`Model ${model} fetch error:`, err.message);
    }
  }

  throw new Error('All models exhausted.');
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: '👋 Namaste! I\'m Niyukti AI, your personal career assistant. Ask me anything about resumes, interviews, DSA, or job hunting!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeModel, setActiveModel] = useState('');
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg = { role: 'user', text: trimmed };
    const historyWithUser = [...messages, userMsg];
    setMessages(historyWithUser);
    setInput('');
    setIsLoading(true);

    try {
      // Pass conversation history for multi-turn context
      const { text: responseText, model } = await callGeminiAPI(trimmed, messages);
      setActiveModel(model);
      setMessages(prev => [...prev, { role: 'bot', text: responseText }]);
    } catch (err) {
      console.error('All models failed:', err);
      setMessages(prev => [...prev, {
        role: 'bot',
        text: '⚠️ I\'m experiencing high traffic right now. Please try again in a moment!',
        isError: true,
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    // Remove last error message and resend last user message
    const lastUserMsg = [...messages].reverse().find(m => m.role === 'user');
    if (lastUserMsg) {
      setMessages(prev => prev.slice(0, -1)); // remove error
      sendMessage(lastUserMsg.text);
    }
  };

  const suggestions = [
    'How to improve my resume?',
    'Crack Google SDE interview?',
    'Best DSA topics for placements?',
  ];

  return (
    <div style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 2000 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="glass"
            style={{
              width: '400px', height: '580px', marginBottom: '20px',
              display: 'flex', flexDirection: 'column', overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,242,255,0.15)',
            }}
          >
            {/* Header */}
            <div style={{ padding: '16px 20px', background: 'var(--gradient-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bot size={20} color="white" />
                </div>
                <div>
                  <div style={{ fontWeight: '700', fontSize: '1rem', color: 'white' }}>Niyukti AI</div>
                  <div style={{ fontSize: '0.72rem', opacity: 0.85, color: 'white', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00ff88', display: 'inline-block', boxShadow: '0 0 4px #00ff88' }} />
                    Online{activeModel ? ` · ${activeModel}` : ''}
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '8px', padding: '7px 9px', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center' }}>
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, padding: '18px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {messages.map((msg, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', gap: '8px', alignItems: 'flex-end' }}>
                  {msg.role === 'bot' && (
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0,242,255,0.1)', border: '1px solid rgba(0,242,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Bot size={14} color="var(--accent-primary)" />
                    </div>
                  )}
                  <div style={{
                    maxWidth: '78%', padding: '11px 16px', fontSize: '0.88rem', lineHeight: 1.65, whiteSpace: 'pre-wrap',
                    borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    background: msg.role === 'user'
                      ? 'linear-gradient(135deg, #7000ff, #00f2ff)'
                      : msg.isError ? 'rgba(255,68,68,0.08)' : 'rgba(255,255,255,0.05)',
                    color: 'white',
                    border: msg.role !== 'user' ? `1px solid ${msg.isError ? 'rgba(255,68,68,0.25)' : 'rgba(255,255,255,0.07)'}` : 'none',
                  }}>
                    {msg.text}
                    {msg.isError && (
                      <button onClick={handleRetry} style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '8px', background: 'rgba(255,68,68,0.15)', border: '1px solid rgba(255,68,68,0.3)', borderRadius: '6px', padding: '4px 10px', color: '#ff9999', cursor: 'pointer', fontSize: '0.78rem' }}>
                        <RefreshCw size={11} /> Retry
                      </button>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <User size={14} color="white" />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing Dots */}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0,242,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={14} color="var(--accent-primary)" />
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)', padding: '14px 18px', borderRadius: '18px 18px 18px 4px' }}>
                    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                      {[0, 1, 2].map(j => (
                        <motion.div key={j} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: j * 0.13 }}
                          style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent-primary)' }} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions (only on first open) */}
            {messages.length === 1 && (
              <div style={{ padding: '0 18px 12px 18px' }}>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '8px' }}>✨ Try asking:</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                  {suggestions.map((s, i) => (
                    <button key={i} onClick={() => sendMessage(s)} style={{ background: 'rgba(0,242,255,0.06)', border: '1px solid rgba(0,242,255,0.2)', borderRadius: '20px', padding: '5px 13px', fontSize: '0.77rem', color: 'var(--accent-primary)', cursor: 'pointer' }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div style={{ padding: '14px 18px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.15)' }}>
              <input
                ref={inputRef}
                type="text"
                placeholder="Ask me anything..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
                style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px 15px', color: 'white', fontSize: '0.88rem', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = 'rgba(0,242,255,0.5)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
              <motion.button
                whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
                onClick={() => sendMessage(input)}
                disabled={isLoading || !input.trim()}
                style={{ background: input.trim() && !isLoading ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '12px', padding: '12px 15px', color: 'white', cursor: input.trim() ? 'pointer' : 'not-allowed', opacity: isLoading ? 0.5 : 1 }}
              >
                <Send size={18} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB Button */}
      <motion.button
        whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(o => !o)}
        style={{ width: '62px', height: '62px', borderRadius: '50%', background: 'var(--gradient-primary)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', boxShadow: '0 10px 35px rgba(0,242,255,0.4)', position: 'relative' }}
      >
        <AnimatePresence mode="wait">
          {isOpen
            ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X size={26} /></motion.div>
            : <motion.div key="msg" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MessageSquare size={26} /></motion.div>
          }
        </AnimatePresence>
        {!isOpen && (
          <motion.div animate={{ scale: [1, 1.4, 1] }} transition={{ repeat: Infinity, duration: 2.2 }}
            style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#ff00e6', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(255,0,230,0.9)' }}>
            <Sparkles size={10} />
          </motion.div>
        )}
      </motion.button>
    </div>
  );
};

export default Chatbot;
