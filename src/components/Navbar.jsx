import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layout, Briefcase, GraduationCap, Building2, ListTodo, User, Map, Bell, AlertCircle, Clock, CheckCircle2, MessageSquare, Sun, Moon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState([
    { id: 1, title: 'Application Update', text: 'Google viewed your profile.', time: '2h ago', icon: <CheckCircle2 size={16} color="#00ff88" /> },
    { id: 2, title: 'Deadline Reminder', text: 'Amazon OA deadline tomorrow!', time: '5h ago', icon: <AlertCircle size={16} color="#ff4444" /> },
    { id: 3, title: 'Interview Scheduled', text: 'TCS technical round at 3 PM.', time: '1d ago', icon: <Clock size={16} color="#00f2ff" /> },
  ]);

  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '1200px',
      height: '70px',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 30px'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'white' }}>
        <div style={{
          background: 'var(--gradient-primary)',
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Layout size={24} />
        </div>
        <span style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '1px' }}>NIY<span className="gradient-text">UKTI</span></span>
      </Link>

      <div className="nav-links" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <NavLink to="/jobs" icon={<Briefcase size={18} />} label="Jobs" />
        <NavLink to="/prep" icon={<GraduationCap size={18} />} label="Preparation" />
        <NavLink to="/roadmap" icon={<Map size={18} />} label="AI Roadmap" />
        <NavLink to="/resume-ai" icon={<Sparkles size={18} />} label="Resume AI" />
        <NavLink to="/community" icon={<MessageSquare size={18} />} label="Community" />
        <NavLink to="/companies" icon={<Building2 size={18} />} label="Companies" />
        <NavLink to="/dsa" icon={<ListTodo size={18} />} label="DSA Sheet" />
        <NavLink to="/dashboard" icon={<User size={18} />} label="Dashboard" />
      </div>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <motion.div 
          whileHover={{ scale: 1.1 }}
          onClick={toggleTheme}
          style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            background: 'rgba(255,255,255,0.05)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            cursor: 'pointer',
            border: '1px solid var(--glass-border)'
          }}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </motion.div>

        <div style={{ position: 'relative' }}>
          <motion.div 
            whileHover={{ scale: 1.1 }}
            onClick={() => setShowNotifications(!showNotifications)}
            style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              background: 'rgba(255,255,255,0.05)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer',
              border: '1px solid var(--glass-border)'
            }}
          >
            <Bell size={20} />
            <div style={{ position: 'absolute', top: '8px', right: '8px', width: '8px', height: '8px', background: '#ff00e6', borderRadius: '50%' }}></div>
          </motion.div>

          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="glass"
                style={{
                  position: 'absolute',
                  top: '55px',
                  right: '0',
                  width: '300px',
                  padding: '20px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  zIndex: 1001
                }}
              >
                <h4 style={{ marginBottom: '15px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Notifications</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  {notifications.map(n => (
                    <div key={n.id} style={{ display: 'flex', gap: '12px', fontSize: '0.85rem' }}>
                      <div style={{ marginTop: '3px' }}>{n.icon}</div>
                      <div>
                        <div style={{ fontWeight: 'bold' }}>{n.title}</div>
                        <div style={{ color: 'var(--text-muted)' }}>{n.text}</div>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <button className="btn-primary">Get Started</button>
      </div>
    </nav>
  );
};

const NavLink = ({ to, icon, label }) => (
  <Link to={to} style={{
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    textDecoration: 'none',
    color: 'var(--text-muted)',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'color 0.3s ease'
  }} onMouseOver={(e) => e.target.style.color = 'white'} 
     onMouseOut={(e) => e.target.style.color = 'var(--text-muted)'}>
    {icon}
    {label}
  </Link>
);

export default Navbar;
