import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Map, Calendar, Code, BookOpen, Sparkles, Download, ChevronRight, Loader2 } from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyBRnGenaZnFc-a52GwI7O8dOJw6GsPh3vc";
const genAI = new GoogleGenerativeAI(API_KEY);

const Roadmap = () => {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [roadmap, setRoadmap] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateRoadmap = async () => {
    if (!company || !role) return;
    setIsLoading(true);

    try {
      let model;
      try {
        model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      } catch (e) {
        try {
          model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        } catch (e2) {
          model = genAI.getGenerativeModel({ model: "gemini-pro" });
        }
      }
      
      const prompt = `Generate a detailed career roadmap for a student who wants to become a ${role} at ${company}.
      Return the response in a structured format with the following sections:
      1. Topic Roadmap (Core technical topics to master)
      2. Timeline (Week-by-week plan for 8 weeks)
      3. Coding Goals (Specific DSA or project goals)
      4. Aptitude Targets (Key areas for exams)
      Keep the advice professional and high-impact. Use markdown for the content.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      setRoadmap(response.text());
    } catch (error) {
      console.error("Roadmap Generation Error:", error);
      alert("I'm having trouble connecting to my AI roadmap engine. Please ensure your API key is valid and try again in a few seconds.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '10px' }}>AI <span className="gradient-text">Roadmap Generator</span></h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Get a personalized, data-driven path to your dream career.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: roadmap ? '1fr' : '1fr', gap: '40px' }}>
        {/* Input Form */}
        {!roadmap && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '50px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ marginBottom: '40px' }}>
              <div style={{ width: '80px', height: '80px', background: 'var(--gradient-primary)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
                <Target size={40} color="white" />
              </div>
              <h2 style={{ fontSize: '2rem' }}>Where do you see yourself?</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '500px', margin: '0 auto' }}>
              <div style={{ textAlign: 'left' }}>
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '8px' }}>Dream Company</label>
                <input 
                  type="text" 
                  placeholder="e.g. Google, Amazon, Microsoft" 
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '15px', color: 'white', fontSize: '1rem' }}
                />
              </div>
              <div style={{ textAlign: 'left' }}>
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '8px' }}>Target Role</label>
                <input 
                  type="text" 
                  placeholder="e.g. Backend Engineer, Frontend Dev, Data Scientist" 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '15px', color: 'white', fontSize: '1rem' }}
                />
              </div>
              <button 
                onClick={generateRoadmap}
                disabled={isLoading}
                className="btn-primary" 
                style={{ padding: '18px', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
              >
                {isLoading ? <Loader2 size={24} className="animate-spin" /> : <><Sparkles size={20} /> Generate My Roadmap</>}
              </button>
            </div>
          </motion.div>
        )}

        {/* Roadmap Output */}
        <AnimatePresence>
          {roadmap && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '20px' }}>
                <div>
                  <h2 style={{ fontSize: '2.2rem' }}>Your Roadmap to <span className="gradient-text">{company}</span></h2>
                  <p style={{ color: 'var(--text-muted)' }}>Position: {role} • 8-Week Intense Preparation Path</p>
                </div>
                <button className="btn-outline" onClick={() => setRoadmap(null)}>Generate New</button>
              </div>

              <div style={{ color: 'white', lineHeight: 1.8, fontSize: '1.1rem' }}>
                <div className="roadmap-content">
                  {roadmap.split('\n').map((line, i) => {
                    if (line.startsWith('#')) return <h3 key={i} style={{ color: 'var(--accent-primary)', marginTop: '30px', marginBottom: '15px' }}>{line.replace(/#/g, '')}</h3>;
                    if (line.startsWith('*') || line.startsWith('-')) return <li key={i} style={{ marginLeft: '20px', marginBottom: '8px' }}>{line.substring(1).trim()}</li>;
                    return <p key={i}>{line}</p>;
                  })}
                </div>
              </div>

              <div style={{ marginTop: '50px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <QuickLinkCard icon={<Code color="#00f2ff" />} title="Practice DSA" desc="Problems relevant to this path" />
                <QuickLinkCard icon={<BookOpen color="#7000ff" />} title="Study Notes" desc="Topic-wise preparation material" />
                <QuickLinkCard icon={<Calendar color="#00ff88" />} title="Weekly Goals" desc="Track your progress week by week" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const QuickLinkCard = ({ icon, title, desc }) => (
  <div className="glass glass-hover" style={{ padding: '25px', textAlign: 'center', background: 'rgba(255,255,255,0.02)' }}>
    <div style={{ marginBottom: '15px', display: 'flex', justifyContent: 'center' }}>{icon}</div>
    <h4 style={{ marginBottom: '10px' }}>{title}</h4>
    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{desc}</p>
  </div>
);

export default Roadmap;
