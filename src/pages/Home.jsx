import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Rocket, Target, Users, BookOpen, Star, ArrowRight, Zap, Shield, Globe, Sparkles, BrainCircuit } from 'lucide-react';

const Home = () => {
  return (
    <div>
      {/* Premium Hero Section */}
      <section className="container" style={{ 
        minHeight: '90vh', 
        display: 'flex', 
        alignItems: 'center', 
        padding: '100px 20px 50px 20px',
        position: 'relative'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center', width: '100%' }}>
          
          {/* Left Text Content */}
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(0, 242, 255, 0.1)', padding: '10px 20px', borderRadius: '30px', border: '1px solid rgba(0, 242, 255, 0.2)', marginBottom: '30px' }}>
              <Sparkles size={16} color="var(--accent-primary)" />
              <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--accent-primary)', letterSpacing: '2px', textTransform: 'uppercase' }}>NIYUKTI — Next-Gen Career AI</span>
            </div>
            
            <h1 style={{ fontSize: '4.5rem', fontWeight: '800', lineHeight: 1.1, marginBottom: '25px', letterSpacing: '-1px' }}>
              Accelerate Your <br/> <span className="gradient-text">Potential</span>
            </h1>
            
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '550px', marginBottom: '40px', lineHeight: 1.6 }}>
              The premium, all-in-one AI platform to optimize your resume, prepare for rigorous interviews, and land your dream tech role faster.
            </p>
            
            <div style={{ display: 'flex', gap: '20px' }}>
              <Link to="/resume-ai" className="btn-primary" style={{ padding: '18px 40px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '14px' }}>
                Analyze Resume <ArrowRight size={20} />
              </Link>
              <Link to="/jobs" className="btn-outline" style={{ padding: '18px 40px', fontSize: '1.1rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)' }}>
                Explore Roles
              </Link>
            </div>
            
            <div style={{ marginTop: '50px', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ display: 'flex' }}>
                {[1, 2, 3, 4].map(i => (
                  <div key={i} style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--glass-border)', marginLeft: i !== 1 ? '-15px' : '0', border: '2px solid var(--bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <UserIcon size={20} color="var(--text-muted)" />
                  </div>
                ))}
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Joined by <strong style={{ color: 'white' }}>50,000+</strong> ambitious students on NIYUKTI.</p>
            </div>
          </motion.div>

          {/* Right Image Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 1, delay: 0.2 }}
            style={{ position: 'relative', height: '600px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            {/* Glowing Backdrop */}
            <div style={{ position: 'absolute', width: '300px', height: '300px', background: 'var(--accent-primary)', filter: 'blur(100px)', opacity: 0.15, borderRadius: '50%' }}></div>
            
            <motion.img 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              src="/assets/hero.png" 
              alt="AI Core" 
              style={{ width: '100%', maxWidth: '500px', objectFit: 'contain', zIndex: 2, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))' }} 
            />
          </motion.div>

        </div>
      </section>

      {/* Bento Box Features */}
      <section className="container" style={{ padding: '120px 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '20px', letterSpacing: '-0.5px' }}>NIYUKTI's Powerful <span className="gradient-text">Ecosystem</span></h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>A unified suite of intelligent tools designed for India's next-gen engineers.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gridAutoRows: 'minmax(300px, auto)', gap: '25px' }}>
          
          {/* Large Feature 1 */}
          <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ gridColumn: 'span 8', padding: '40px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ zIndex: 2 }}>
              <div style={{ background: 'rgba(0, 242, 255, 0.1)', padding: '15px', borderRadius: '15px', display: 'inline-block', marginBottom: '20px' }}>
                <BrainCircuit size={32} color="var(--accent-primary)" />
              </div>
              <h3 style={{ fontSize: '2.2rem', marginBottom: '15px' }}>AI Resume Analyzer</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '400px', marginBottom: '30px' }}>Upload your PDF. Get instant ATS scores, keyword gap analysis, and tailored formatting advice powered by Gemini 2.5.</p>
              <Link to="/resume-ai" style={{ color: 'var(--accent-primary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>Try Analyzer <ArrowRight size={18} /></Link>
            </div>
            <div style={{ position: 'absolute', right: '-10%', bottom: '-20%', width: '60%', height: '120%', opacity: 0.15, background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)' }}></div>
          </motion.div>

          {/* Small Feature 1 */}
          <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ gridColumn: 'span 4', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
             <div style={{ background: 'rgba(112, 0, 255, 0.1)', padding: '15px', borderRadius: '15px', display: 'inline-block', marginBottom: '20px', alignSelf: 'flex-start' }}>
                <Target size={32} color="var(--accent-secondary)" />
              </div>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>Smart Jobs</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '30px' }}>AI-driven job matching tailored specifically to your exact profile and skills.</p>
              <Link to="/jobs" style={{ color: 'var(--accent-secondary)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>Browse <ArrowRight size={18} /></Link>
          </motion.div>

          {/* Small Feature 2 with Image */}
          <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ gridColumn: 'span 5', padding: '0', position: 'relative', overflow: 'hidden', minHeight: '350px' }}>
            <div style={{ padding: '40px', zIndex: 2, position: 'relative' }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>Interview Experiences</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '200px' }}>Learn from the community and share your own interview journeys.</p>
              <Link to="/community" style={{ color: 'white', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '20px' }}>Join Community <ArrowRight size={18} /></Link>
            </div>
            <img src="/assets/jobs.png" alt="Network" style={{ position: 'absolute', bottom: '-20px', right: '-40px', width: '90%', opacity: 0.5, filter: 'drop-shadow(0 -10px 20px rgba(0,0,0,0.5))' }} />
          </motion.div>

          {/* Medium Feature */}
          <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ gridColumn: 'span 7', padding: '40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ background: 'rgba(255, 204, 0, 0.1)', padding: '15px', borderRadius: '15px', display: 'inline-block', marginBottom: '20px' }}>
                <BookOpen size={32} color="#ffcc00" />
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '15px' }}>Preparation Hub</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '300px', marginBottom: '20px' }}>Master DSA, System Design, and Behavioral rounds with our structured sheets.</p>
              <Link to="/prep" style={{ color: '#ffcc00', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>Start Prep <ArrowRight size={18} /></Link>
            </div>
            <div style={{ width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(255,204,0,0.15) 0%, transparent 60%)', borderRadius: '50%' }}></div>
          </motion.div>

          {/* New Feature: App Tracker */}
          <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ gridColumn: 'span 4', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
             <div style={{ background: 'rgba(0, 255, 136, 0.1)', padding: '15px', borderRadius: '15px', display: 'inline-block', marginBottom: '20px', alignSelf: 'flex-start' }}>
                <Shield size={32} color="#00ff88" />
              </div>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '15px' }}>App Tracker</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '30px' }}>Visual timeline to track all your job applications in one single dashboard.</p>
              <Link to="/dashboard" style={{ color: '#00ff88', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>View Dashboard <ArrowRight size={18} /></Link>
          </motion.div>

          {/* New Feature: AI Roadmap */}
          <motion.div whileHover={{ scale: 1.02 }} className="glass" style={{ gridColumn: 'span 8', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
             <div style={{ zIndex: 2 }}>
               <div style={{ background: 'rgba(255, 68, 68, 0.1)', padding: '15px', borderRadius: '15px', display: 'inline-block', marginBottom: '20px', alignSelf: 'flex-start' }}>
                  <Rocket size={32} color="#ff4444" />
                </div>
                <h3 style={{ fontSize: '2.2rem', marginBottom: '15px' }}>AI Roadmap Generator</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '500px', marginBottom: '30px' }}>Input your dream company and role, and let Gemini generate a customized, week-by-week study plan.</p>
                <Link to="/roadmap" style={{ color: '#ff4444', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>Generate Roadmap <ArrowRight size={18} /></Link>
             </div>
             <div style={{ position: 'absolute', right: '-10%', top: '-20%', width: '50%', height: '140%', opacity: 0.1, background: 'radial-gradient(circle, #ff4444 0%, transparent 70%)' }}></div>
          </motion.div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <motion.div initial={{ scale: 0.95, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} className="glass" style={{ padding: '80px', borderRadius: '40px', background: 'linear-gradient(135deg, rgba(0, 242, 255, 0.1) 0%, rgba(112, 0, 255, 0.1) 100%)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ fontSize: '3.5rem', marginBottom: '25px', fontWeight: '800' }}>Ready to Scale?</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px auto' }}>
            Join thousands of top-tier students securing their future in tech.
          </p>
          <Link to="/dashboard" className="btn-primary" style={{ padding: '20px 60px', fontSize: '1.1rem', borderRadius: '15px', fontWeight: 'bold' }}>
            Enter Dashboard
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

const UserIcon = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

export default Home;
