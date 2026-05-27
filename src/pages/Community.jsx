import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, ThumbsUp, Share2, Plus, User, Search, Tag } from 'lucide-react';

const EXPERIENCES = [
  { 
    id: 1, 
    user: 'Rahul S.', 
    company: 'Google', 
    role: 'SDE Intern', 
    date: 'May 2026', 
    text: 'The interview had 3 technical rounds focusing on Graphs and Dynamic Programming. The interviewer was very helpful.', 
    likes: 42,
    tags: ['Graphs', 'DP', 'Hard']
  },
  { 
    id: 2, 
    user: 'Priya K.', 
    company: 'Amazon', 
    role: 'Full Stack Dev', 
    date: 'Apr 2026', 
    text: 'Standard Amazon rounds: OA, Technical 1, and Bar Raiser. Leadership principles are as important as coding!', 
    likes: 28,
    tags: ['Leadership', 'System Design', 'Medium']
  }
];

const Community = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
        <div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Interview <span className="gradient-text">Experiences</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Learn from the journeys of fellow NIYUKTI students.</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Plus size={20} /> Share My Experience
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '40px' }}>
        {/* Main Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass" style={{ padding: '30px' }}>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px' }}>
                  <div className="skeleton" style={{ width: '50px', height: '50px', borderRadius: '50%' }}></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                    <div className="skeleton" style={{ width: '30%', height: '20px' }}></div>
                    <div className="skeleton" style={{ width: '50%', height: '14px' }}></div>
                  </div>
                </div>
                <div className="skeleton" style={{ width: '100%', height: '16px', marginBottom: '10px' }}></div>
                <div className="skeleton" style={{ width: '80%', height: '16px', marginBottom: '25px' }}></div>
                <div className="skeleton" style={{ width: '60%', height: '20px' }}></div>
              </div>
            ))
          ) : (
            <motion.div
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
              initial="hidden"
              animate="show"
              style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}
            >
              {EXPERIENCES.map(exp => (
                <motion.div 
                  key={exp.id} 
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                  whileHover={{ scale: 1.02, y: -5, transition: { type: 'spring', stiffness: 300 } }}
                  className="glass glass-hover" 
                  style={{ padding: '30px' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                      <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={24} color="var(--accent-primary)" />
                      </div>
                      <div>
                        <h4 style={{ fontSize: '1.2rem' }}>{exp.user}</h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{exp.role} at <span style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{exp.company}</span> • {exp.date}</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {exp.tags.map(tag => <span key={tag} style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.03)', padding: '4px 10px', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>{tag}</span>)}
                    </div>
                  </div>
                  <p style={{ lineHeight: 1.7, fontSize: '1.05rem', marginBottom: '25px' }}>{exp.text}</p>
                  <div style={{ display: 'flex', gap: '25px', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
                    <ActionBtn icon={<ThumbsUp size={18} />} label={exp.likes} />
                    <ActionBtn icon={<MessageSquare size={18} />} label="8 Comments" />
                    <ActionBtn icon={<Share2 size={18} />} label="Share" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div className="glass" style={{ padding: '25px' }}>
            <h4 style={{ marginBottom: '20px' }}>Search Experiences</h4>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search company or tag..." 
                style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '12px 12px 12px 40px', color: 'white', fontSize: '0.9rem' }} 
              />
            </div>
          </div>

          <div className="glass" style={{ padding: '25px' }}>
            <h4 style={{ marginBottom: '20px' }}>Trending Topics</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {['Dynamic Programming', 'System Design', 'Behavioral', 'Amazon', 'Google', 'SDE-2'].map(tag => (
                <span key={tag} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Tag size={14} /> {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActionBtn = ({ icon, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.9rem' }}>
    {icon} {label}
  </div>
);

export default Community;
