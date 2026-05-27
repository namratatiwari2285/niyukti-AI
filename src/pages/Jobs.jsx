import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Briefcase, DollarSign, Heart, Filter, X, ChevronDown, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = "AIzaSyBRnGenaZnFc-a52GwI7O8dOJw6GsPh3vc";
const genAI = new GoogleGenerativeAI(API_KEY);

const JOBS_DATA = [
  { id: 1, title: 'Software Engineer', company: 'Google', location: 'Mountain View, CA', salary: '$150k - $220k', type: 'Full-time', logo: 'G', category: 'SDE' },
  { id: 2, title: 'Frontend Developer', company: 'Meta', location: 'Remote', salary: '$130k - $190k', type: 'Full-time', logo: 'M', category: 'Frontend' },
  { id: 3, title: 'Backend Architect', company: 'Amazon', location: 'Seattle, WA', salary: '$160k - $240k', type: 'Contract', logo: 'A', category: 'Backend' },
  { id: 4, title: 'UI/UX Designer', company: 'Netflix', location: 'Los Gatos, CA', salary: '$120k - $180k', type: 'Full-time', logo: 'N', category: 'Design' },
  { id: 5, title: 'Data Scientist', company: 'Microsoft', location: 'Redmond, WA', salary: '$140k - $210k', type: 'Full-time', logo: 'M', category: 'Data' },
  { id: 6, title: 'DevOps Engineer', company: 'Apple', location: 'Cupertino, CA', salary: '$145k - $205k', type: 'Full-time', logo: 'A', category: 'DevOps' },
];

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);
  const [isRecommending, setIsRecommending] = useState(false);
  
  const [filters, setFilters] = useState({
    location: 'All',
    type: 'All',
    category: 'All'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem('saved_jobs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    // Simulate network request for basic jobs
    const timer = setTimeout(() => setIsLoading(false), 800);
    
    // Fetch AI Recommendations
    fetchRecommendations();
    
    return () => clearTimeout(timer);
  }, []);

  const fetchRecommendations = async () => {
    setIsRecommending(true);
    try {
      const profileStr = localStorage.getItem('student_profile') || '{"skills":["JavaScript","React","Node.js"],"branch":"Computer Science"}';
      const appliedStr = localStorage.getItem('applied_jobs') || '[]';
      
      const prompt = `
        You are an AI Career Matchmaker.
        Match the student profile to the available jobs.
        Return EXACTLY a JSON array of objects.
        Format: [{"jobId": 1, "reason": "Short 1-sentence personalized reason"}]
        Return top 2 matches maximum. No markdown, just raw JSON array.
        
        Student Profile: ${profileStr}
        Applied Jobs: ${appliedStr}
        Available Jobs: ${JSON.stringify(JOBS_DATA.map(j => ({ id: j.id, title: j.title, category: j.category })))}
      `;
      
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const result = await model.generateContent(prompt);
      let text = result.response.text().trim();
      if (text.startsWith('```json')) text = text.replace(/```json/g, '').replace(/```/g, '').trim();
      
      const recs = JSON.parse(text);
      // Map back to full job data
      const matchedJobs = recs.map(rec => {
        const job = JOBS_DATA.find(j => j.id === rec.jobId);
        return job ? { ...job, reason: rec.reason } : null;
      }).filter(Boolean);
      
      setRecommendations(matchedJobs);
    } catch (err) {
      console.error("Failed to fetch recommendations:", err);
    } finally {
      setIsRecommending(false);
    }
  };

  useEffect(() => {
    localStorage.setItem('saved_jobs', JSON.stringify(savedJobs));
  }, [savedJobs]);

  const toggleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const filteredJobs = JOBS_DATA.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = filters.location === 'All' || job.location.includes(filters.location);
    const matchesType = filters.type === 'All' || job.type === filters.type;
    const matchesCategory = filters.category === 'All' || job.category === filters.category;
    
    return matchesSearch && matchesLocation && matchesType && matchesCategory;
  });

  const handleApply = (job) => {
    const saved = localStorage.getItem('applied_jobs');
    const applications = saved ? JSON.parse(saved) : [];
    
    if (!applications.find(a => a.id === job.id)) {
      const newApp = {
        id: job.id,
        company: job.company,
        role: job.title,
        date: new Date().toISOString().split('T')[0],
        status: 'Applied',
        timeline: [
          { status: 'Applied', date: new Date().toLocaleDateString(), completed: true }
        ]
      };
      localStorage.setItem('applied_jobs', JSON.stringify([...applications, newApp]));
      alert(`Successfully applied to ${job.company}!`);
    } else {
      alert('You have already applied to this job.');
    }
  };

  const locations = ['All', 'Remote', 'CA', 'WA', 'Seattle'];
  const types = ['All', 'Full-time', 'Contract', 'Internship'];
  const categories = ['All', 'SDE', 'Frontend', 'Backend', 'Design', 'Data'];

  return (
    <div className="container" style={{ paddingBottom: '100px' }}>
      <div style={{ marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Explore <span className="gradient-text">Opportunities</span></h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Smart search for the next step in your career.</p>
      </div>

      {/* AI Recommendations Section */}
      <div style={{ marginBottom: '50px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.8rem', marginBottom: '20px' }}>
          <Sparkles color="var(--accent-primary)" /> AI Recommended for You
        </h2>
        {isRecommending ? (
          <div className="glass" style={{ padding: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }}>
            <Loader2 className="animate-spin" color="var(--accent-primary)" />
            <span style={{ color: 'var(--text-muted)' }}>Analyzing your profile...</span>
          </div>
        ) : recommendations.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {recommendations.map(job => (
              <motion.div key={`rec-${job.id}`} whileHover={{ scale: 1.02, y: -5 }} className="glass" style={{ padding: '25px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'var(--gradient-primary)' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <div style={{ width: '50px', height: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{job.logo}</div>
                  <span style={{ fontSize: '0.8rem', background: 'rgba(0, 242, 255, 0.1)', color: 'var(--accent-primary)', padding: '5px 12px', borderRadius: '20px', border: '1px solid rgba(0,242,255,0.2)' }}>Top Match</span>
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{job.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '15px' }}>{job.company} • {job.location}</p>
                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', color: '#ccc', fontStyle: 'italic', marginBottom: '20px' }}>
                  "{job.reason}"
                </div>
                <button className="btn-primary" style={{ width: '100%' }} onClick={() => handleApply(job)}>Apply Now</button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
            Complete your profile in the Dashboard to get personalized recommendations.
          </div>
        )}
      </div>

      {/* Search & Filter Header */}
      <div className="glass" style={{ padding: '25px', marginBottom: '40px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, position: 'relative', minWidth: '250px' }}>
            <Search size={20} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search roles or companies..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '15px 15px 15px 45px', color: 'white', fontSize: '1rem' }} 
            />
          </div>
          <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '15px 25px' }} onClick={() => setShowFilters(!showFilters)}>
            <Filter size={18} /> {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
          <button className="btn-primary" style={{ padding: '15px 40px' }}>Search Jobs</button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              style={{ overflow: 'hidden', marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}
            >
              <FilterSelect label="Location" options={locations} value={filters.location} onChange={(v) => setFilters({...filters, location: v})} />
              <FilterSelect label="Job Type" options={types} value={filters.type} onChange={(v) => setFilters({...filters, type: v})} />
              <FilterSelect label="Category" options={categories} value={filters.category} onChange={(v) => setFilters({...filters, category: v})} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>


      {/* Job Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        {isLoading ? (
          /* Skeleton Loader */
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass" style={{ padding: '30px', display: 'flex', gap: '20px', alignItems: 'center' }}>
              <div className="skeleton" style={{ width: '65px', height: '65px', borderRadius: '15px' }}></div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div className="skeleton" style={{ width: '40%', height: '24px' }}></div>
                <div className="skeleton" style={{ width: '60%', height: '16px' }}></div>
              </div>
              <div className="skeleton" style={{ width: '120px', height: '40px', borderRadius: '12px' }}></div>
            </div>
          ))
        ) : filteredJobs.length > 0 ? (
          <motion.div 
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            initial="hidden"
            animate="show"
            style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}
          >
            {filteredJobs.map((job) => (
              <motion.div 
                key={job.id}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  show: { opacity: 1, x: 0 }
                }}
                whileHover={{ scale: 1.02, y: -5, transition: { type: 'spring', stiffness: 300 } }}
                className="glass glass-hover"
                style={{ padding: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}
              >
                <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
                  <div style={{ width: '65px', height: '65px', background: 'var(--gradient-primary)', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: 'bold', color: 'white' }}>
                    {job.logo}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '5px' }}>
                      <h3 style={{ fontSize: '1.4rem' }}>{job.title}</h3>
                      <span style={{ background: 'rgba(0, 242, 255, 0.1)', color: 'var(--accent-primary)', padding: '2px 10px', borderRadius: '10px', fontSize: '0.75rem', border: '1px solid rgba(0, 242, 255, 0.2)' }}>New</span>
                    </div>
                    <div style={{ display: 'flex', gap: '25px', color: 'var(--text-muted)', fontSize: '0.95rem', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Briefcase size={16} /> {job.company}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={16} /> {job.location}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><DollarSign size={16} /> {job.salary}</span>
                    </div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <motion.button 
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleSaveJob(job.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: savedJobs.includes(job.id) ? '#ff0066' : 'var(--text-muted)' }}
                  >
                    <Heart size={24} fill={savedJobs.includes(job.id) ? '#ff0066' : 'none'} />
                  </motion.button>
                  <motion.button whileTap={{ scale: 0.95 }} className="btn-outline" style={{ padding: '12px 30px' }} onClick={() => handleApply(job)}>Apply Now</motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <Search size={60} color="var(--text-muted)" style={{ marginBottom: '20px', opacity: 0.3 }} />
            <h3>No jobs found matching your criteria.</h3>
            <p style={{ color: 'var(--text-muted)' }}>Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const FilterSelect = ({ label, options, value, onChange }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{label}</label>
    <select 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '12px', color: 'white', outline: 'none' }}
    >
      {options.map(opt => <option key={opt} value={opt} style={{ background: '#111' }}>{opt}</option>)}
    </select>
  </div>
);

export default Jobs;
