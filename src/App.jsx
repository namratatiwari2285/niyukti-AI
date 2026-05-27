import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Prep from './pages/Prep';
import Companies from './pages/Companies';
import DSASheets from './pages/DSASheets';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import CompanyDetail from './pages/CompanyDetail';
import Community from './pages/Community';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import Chatbot from './components/Chatbot';
import PageWrapper from './components/PageWrapper';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/jobs" element={<PageWrapper><Jobs /></PageWrapper>} />
        <Route path="/prep" element={<PageWrapper><Prep /></PageWrapper>} />
        <Route path="/companies" element={<PageWrapper><Companies /></PageWrapper>} />
        <Route path="/dsa" element={<PageWrapper><DSASheets /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
        <Route path="/roadmap" element={<PageWrapper><Roadmap /></PageWrapper>} />
        <Route path="/company/:name" element={<PageWrapper><CompanyDetail /></PageWrapper>} />
        <Route path="/community" element={<PageWrapper><Community /></PageWrapper>} />
        <Route path="/resume-ai" element={<PageWrapper><ResumeAnalyzer /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main style={{ paddingTop: '120px', minHeight: 'calc(100vh - 100px)' }}>
          <AnimatedRoutes />
        </main>
        
        <Chatbot />
        
        {/* Footer */}
        <footer style={{ padding: '60px 0', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.06)', marginTop: '50px' }}>
          <div style={{ marginBottom: '15px' }}>
            <span style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '2px' }}>NIY<span className="gradient-text">UKTI</span></span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>© 2026 NIYUKTI. The AI-powered career platform built for India's future engineers.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
