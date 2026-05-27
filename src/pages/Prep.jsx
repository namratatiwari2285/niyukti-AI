import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Code, Terminal, Users, ChevronRight } from 'lucide-react';

const PREP_CATEGORIES = [
  { 
    id: 'aptitude', 
    title: 'Aptitude', 
    icon: <BookOpen size={24} />, 
    color: '#00f2ff',
    topics: ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'Data Interpretation']
  },
  { 
    id: 'dsa', 
    title: 'DSA Concepts', 
    icon: <Code size={24} />, 
    color: '#7000ff',
    topics: ['Complexity Analysis', 'Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming']
  },
  { 
    id: 'technical', 
    title: 'Technical', 
    icon: <Terminal size={24} />, 
    color: '#00ff88',
    topics: ['Operating Systems', 'DBMS', 'Computer Networks', 'System Design', 'OOPs Concepts']
  },
  { 
    id: 'hr', 
    title: 'HR Interview', 
    icon: <Users size={24} />, 
    color: '#ffcc00',
    topics: ['Behavioral Questions', 'Situation Handling', 'Company Culture', 'Negotiation Tips']
  }
];

const Prep = () => {
  const [activeCategory, setActiveCategory] = useState(PREP_CATEGORIES[0]);

  return (
    <div className="container">
      <div style={{ marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Interview <span className="gradient-text">Preparation</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Curated notes and practice problems to help you ace your interviews.</p>
      </div>

      <div className="responsive-grid" style={{ gridTemplateColumns: 'minmax(250px, 1fr) 2fr' }}>
        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {PREP_CATEGORIES.map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ x: 10 }}
              onClick={() => setActiveCategory(cat)}
              className="glass"
              style={{
                padding: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                borderLeft: activeCategory.id === cat.id ? `4px solid ${cat.color}` : '1px solid var(--glass-border)',
                background: activeCategory.id === cat.id ? 'rgba(255,255,255,0.05)' : 'var(--bg-card)'
              }}
            >
              <div style={{ color: cat.color }}>{cat.icon}</div>
              <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{cat.title}</span>
            </motion.div>
          ))}
        </div>

        {/* Content Area */}
        <motion.div 
          key={activeCategory.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass" 
          style={{ padding: '40px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
            <div style={{ color: activeCategory.color }}>{activeCategory.icon}</div>
            <h2 style={{ fontSize: '2rem' }}>{activeCategory.title} Notes</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {activeCategory.topics.map((topic, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.02 }}
                className="glass"
                style={{ 
                  padding: '25px', 
                  background: 'rgba(255,255,255,0.02)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <span style={{ fontWeight: '500' }}>{topic}</span>
                <ChevronRight size={18} color="var(--text-muted)" />
              </motion.div>
            ))}
          </div>

          <div style={{ marginTop: '50px', padding: '30px', background: 'rgba(0, 242, 255, 0.05)', borderRadius: '15px', border: '1px dashed var(--accent-primary)' }}>
            <h3 style={{ marginBottom: '15px' }}>Practice Makes Perfect</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              We have compiled a list of 100+ most asked questions in {activeCategory.title}.
            </p>
            <button className="btn-primary">Take a Mock Test</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Prep;
