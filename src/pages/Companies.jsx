import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, CheckCircle2, Info, ChevronDown } from 'lucide-react';

const COMPANIES_DATA = [
  {
    id: 1,
    name: 'TCS (Tata Consultancy Services)',
    role: 'Ninja / Digital / Prime',
    eligibility: '60% throughout in 10th, 12th & Graduation. No active backlogs.',
    process: [
      { step: 'Aptitude Test', detail: 'Quants, Logical, Verbal (90 mins)' },
      { step: 'Coding Round', detail: '2 Problems (Medium to Hard)' },
      { step: 'Technical Interview', detail: 'Projects, CS Fundamentals' },
      { step: 'HR Interview', detail: 'Behavioral & Salary discussion' }
    ],
    syllabus: 'Probability, Coding (C++/Java/Python), DBMS, OS.'
  },
  {
    id: 2,
    name: 'Amazon',
    role: 'SDE-1 / Intern',
    eligibility: 'Graduation in CS/IT or related field. Strong DSA skills.',
    process: [
      { step: 'Online Assessment', detail: '2 Coding questions + SDE Simulation' },
      { step: 'Technical Round 1', detail: 'Deep DSA and Optimization' },
      { step: 'Technical Round 2', detail: 'System Design & Bar Raiser' },
      { step: 'HR/Managerial', detail: 'Leadership Principles focus' }
    ],
    syllabus: 'Advanced DSA (Trees, Graphs, DP), Low Level Design.'
  },
  {
    id: 3,
    name: 'Google',
    role: 'Software Engineer (L3)',
    eligibility: 'Strong academic background. Expert level DSA proficiency.',
    process: [
      { step: 'Phone Screen', detail: 'Basic Algorithms & Logic' },
      { step: 'Onsite Round 1', detail: 'Coding & Data Structures' },
      { step: 'Onsite Round 2', detail: 'Algorithmic Complexity' },
      { step: 'Onsite Round 3', detail: 'Googlyness & Leadership' }
    ],
    syllabus: 'Hard Algorithms, Discrete Math, Complexity Theory.'
  }
];

const Companies = () => {
  const [expandedId, setExpandedId] = useState(1);

  return (
    <div className="container">
      <div style={{ marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Hiring <span className="gradient-text">Processes</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Get inside info on how top companies hire their talent.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        {COMPANIES_DATA.map((company) => (
          <motion.div 
            key={company.id}
            className="glass"
            style={{ overflow: 'hidden' }}
          >
            <div 
              onClick={() => setExpandedId(expandedId === company.id ? null : company.id)}
              style={{ 
                padding: '30px', 
                cursor: 'pointer', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                background: expandedId === company.id ? 'rgba(255,255,255,0.03)' : 'transparent'
              }}
            >
              <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <Building2 size={24} color="var(--accent-primary)" />
                <div>
                  <h3 style={{ fontSize: '1.4rem' }}>{company.name}</h3>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{company.role}</span>
                </div>
              </div>
              <ChevronDown 
                size={24} 
                style={{ 
                  transform: expandedId === company.id ? 'rotate(180deg)' : 'rotate(0)',
                  transition: 'transform 0.3s ease'
                }} 
              />
            </div>

            {expandedId === company.id && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                style={{ padding: '0 30px 30px 30px' }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '20px' }}>
                  {/* Left Column */}
                  <div>
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', color: 'var(--accent-primary)' }}>
                      <Info size={18} /> Eligibility & Syllabus
                    </h4>
                    <p style={{ marginBottom: '15px' }}><strong>Eligibility:</strong> {company.eligibility}</p>
                    <p><strong>Major Topics:</strong> {company.syllabus}</p>
                  </div>

                  {/* Right Column */}
                  <div>
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px', color: 'var(--accent-primary)' }}>
                      <CheckCircle2 size={18} /> Selection Process
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                      {company.process.map((p, i) => (
                        <div key={i} style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', borderLeft: '2px solid var(--accent-secondary)' }}>
                          <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>Round {i+1}: {p.step}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{p.detail}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Companies;
