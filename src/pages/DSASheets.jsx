import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, ExternalLink, Filter } from 'lucide-react';

const DSA_DATA = [
  { 
    topic: 'Arrays', 
    problems: [
      { id: 1, title: 'Two Sum', difficulty: 'Easy', link: '#' },
      { id: 2, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', link: '#' },
      { id: 3, title: 'Maximum Subarray (Kadane)', difficulty: 'Medium', link: '#' },
      { id: 4, title: 'Contains Duplicate', difficulty: 'Easy', link: '#' },
      { id: 5, title: 'Merge Intervals', difficulty: 'Medium', link: '#' }
    ]
  },
  { 
    topic: 'Strings', 
    problems: [
      { id: 6, title: 'Valid Anagram', difficulty: 'Easy', link: '#' },
      { id: 7, title: 'Longest Palindromic Substring', difficulty: 'Medium', link: '#' },
      { id: 8, title: 'String to Integer (atoi)', difficulty: 'Medium', link: '#' },
      { id: 9, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', link: '#' }
    ]
  },
  { 
    topic: 'Trees', 
    problems: [
      { id: 10, title: 'Invert Binary Tree', difficulty: 'Easy', link: '#' },
      { id: 11, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', link: '#' },
      { id: 12, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', link: '#' }
    ]
  }
];

const DSASheets = () => {
  const [completed, setCompleted] = useState(() => {
    const saved = localStorage.getItem('dsa_progress');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTopic, setActiveTopic] = useState('All');

  useEffect(() => {
    localStorage.setItem('dsa_progress', JSON.stringify(completed));
  }, [completed]);

  const toggleComplete = (id) => {
    setCompleted(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const allProblems = DSA_DATA.reduce((acc, curr) => [...acc, ...curr.problems], []);
  const displayProblems = activeTopic === 'All' 
    ? allProblems 
    : DSA_DATA.find(t => t.topic === activeTopic)?.problems || [];

  const progressPercent = Math.round((completed.length / allProblems.length) * 100);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>DSA <span className="gradient-text">Cracker Sheet</span></h1>
          <p style={{ color: 'var(--text-muted)' }}>Top 450+ problems categorized by topic to master data structures.</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '5px' }}>{progressPercent}% Complete</div>
          <div style={{ width: '200px', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              style={{ height: '100%', background: 'var(--gradient-primary)' }} 
            />
          </div>
        </div>
      </div>

      {/* Topic Filter */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <FilterBtn active={activeTopic === 'All'} label="All" onClick={() => setActiveTopic('All')} />
        {DSA_DATA.map(t => (
          <FilterBtn 
            key={t.topic} 
            active={activeTopic === t.topic} 
            label={t.topic} 
            onClick={() => setActiveTopic(t.topic)} 
          />
        ))}
      </div>

      {/* Problem Table */}
      <div className="glass table-container" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '20px' }}>Status</th>
              <th style={{ padding: '20px' }}>Problem Title</th>
              <th style={{ padding: '20px' }}>Difficulty</th>
              <th style={{ padding: '20px' }}>Practice</th>
            </tr>
          </thead>
          <tbody>
            {displayProblems.map((problem) => (
              <tr 
                key={problem.id} 
                style={{ borderBottom: '1px solid var(--glass-border)', background: completed.includes(problem.id) ? 'rgba(0, 255, 136, 0.05)' : 'transparent' }}
              >
                <td style={{ padding: '20px' }}>
                  <div 
                    onClick={() => toggleComplete(problem.id)}
                    style={{ 
                      width: '24px', 
                      height: '24px', 
                      borderRadius: '6px', 
                      border: '2px solid',
                      borderColor: completed.includes(problem.id) ? '#00ff88' : 'var(--glass-border)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: completed.includes(problem.id) ? '#00ff88' : 'transparent'
                    }}
                  >
                    {completed.includes(problem.id) && <Check size={16} color="black" />}
                  </div>
                </td>
                <td style={{ padding: '20px', fontWeight: '500' }}>{problem.title}</td>
                <td style={{ padding: '20px' }}>
                  <span style={{ 
                    color: problem.difficulty === 'Easy' ? '#00ff88' : problem.difficulty === 'Medium' ? '#ffcc00' : '#ff4444',
                    fontSize: '0.9rem',
                    fontWeight: '600'
                  }}>
                    {problem.difficulty}
                  </span>
                </td>
                <td style={{ padding: '20px' }}>
                  <a href={problem.link} style={{ color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '5px', textDecoration: 'none' }}>
                    Solve <ExternalLink size={14} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const FilterBtn = ({ active, label, onClick }) => (
  <button 
    onClick={onClick}
    style={{
      padding: '8px 20px',
      borderRadius: '20px',
      border: active ? 'none' : '1px solid var(--glass-border)',
      background: active ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.05)',
      color: 'white',
      cursor: 'pointer',
      fontWeight: '500',
      transition: 'all 0.3s ease'
    }}
  >
    {label}
  </button>
);

export default DSASheets;
