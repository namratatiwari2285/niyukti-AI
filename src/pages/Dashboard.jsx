import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, GraduationCap, Briefcase, Plus, X, Upload, 
  CheckCircle2, Clock, AlertCircle, BarChart3, Flame, 
  Calendar, Award, Target, ChevronRight, Settings, Trash2,
  Phone, Link, Code, MapPin, Key, LogOut, Save, Camera
} from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Initialize full profile state
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('student_profile');
    return saved ? JSON.parse(saved) : {
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+91 9876543210',
      college: 'National Institute of Technology',
      degree: 'B.Tech',
      branch: 'Computer Science',
      semester: '6th Semester',
      cgpa: '8.5',
      backlogs: '0',
      skills: ['React', 'JavaScript', 'Python', 'DSA'],
      resume: 'resume_v1.pdf',
      github: 'github.com/johndoe',
      linkedin: 'linkedin.com/in/johndoe',
      preferredRole: 'Frontend Developer',
      preferredLocation: 'Bangalore, India',
      projects: ['NIYUKTI AI', 'Portfolio'],
      streak: 5,
      photo: null
    };
  });

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('applied_jobs');
    return saved ? JSON.parse(saved) : [
      { id: 1, company: 'Google', role: 'SDE Intern', date: '2026-05-01', status: 'Interviewing', timeline: [
        { status: 'Applied', date: 'May 01', completed: true },
        { status: 'OA', date: 'May 05', completed: true },
        { status: 'Interview', date: 'May 10', completed: false }
      ]},
      { id: 2, company: 'Amazon', role: 'Software Engineer', date: '2026-04-25', status: 'Applied', timeline: [
        { status: 'Applied', date: 'Apr 25', completed: true }
      ]}
    ];
  });

  const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem('saved_jobs');
    return saved ? JSON.parse(saved) : [
      { id: 3, company: 'Microsoft', role: 'Frontend Engineer', location: 'Hyderabad' }
    ];
  });

  const [certificates, setCertificates] = useState([
    { id: 1, name: 'Meta Frontend Developer', issuer: 'Coursera', date: '2026-02-15' },
    { id: 2, name: 'AWS Cloud Practitioner', issuer: 'Amazon', date: '2026-03-20' }
  ]);

  const [newSkill, setNewSkill] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  // Profile completion calculation
  const calculateCompletion = () => {
    let score = 0;
    const fields = ['name', 'email', 'phone', 'college', 'degree', 'semester', 'github', 'linkedin', 'preferredRole'];
    fields.forEach(f => { if (profile[f]) score += 7; });
    if (profile.skills.length >= 3) score += 10;
    if (profile.resume) score += 12;
    if (profile.photo) score += 5;
    return Math.min(100, score);
  };
  const completion = calculateCompletion();

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const addSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      setProfile(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill) => {
    setProfile(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const handleSaveProfile = () => {
    setIsSaving(true);
    localStorage.setItem('student_profile', JSON.stringify(profile));
    setTimeout(() => setIsSaving(false), 800);
  };

  const handleLogout = () => {
    // In a real app, clear auth tokens here
    navigate('/');
  };

  const skillData = [
    { subject: 'React', A: 80, fullMark: 100 },
    { subject: 'DSA', A: 50, fullMark: 100 },
    { subject: 'Communication', A: 70, fullMark: 100 },
    { subject: 'DBMS', A: 65, fullMark: 100 },
    { subject: 'System Design', A: 40, fullMark: 100 },
    { subject: 'Aptitude', A: 85, fullMark: 100 },
  ];

  return (
    <div className="container" style={{ paddingBottom: '100px' }}>
      
      {/* Dashboard Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
        <div>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '10px' }}>Student <span className="gradient-text">Dashboard</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Welcome back, {profile.name.split(' ')[0]}! Keep the momentum going.</p>
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <div className="glass" style={{ padding: '15px 25px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid rgba(255, 68, 0, 0.3)' }}>
            <Flame color="#ff4400" size={24} />
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{profile.streak} Day Streak</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Top 5% Student</div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '40px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '15px' }}>
        <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={<BarChart3 size={18} />} label="Overview" />
        <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} icon={<User size={18} />} label="My Profile" />
        <TabButton active={activeTab === 'jobs'} onClick={() => setActiveTab('jobs')} icon={<Briefcase size={18} />} label="Saved & Applied" />
      </div>

      <AnimatePresence mode="wait">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="responsive-grid">
            {/* Left Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              
              {/* Profile Completion Meter */}
              <div className="glass" style={{ padding: '30px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, height: '4px', width: `${completion}%`, background: 'var(--gradient-primary)' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '1.3rem' }}>Profile Completion</h3>
                  <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{completion}%</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.05)', height: '10px', borderRadius: '5px', marginBottom: '20px' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${completion}%` }} style={{ height: '100%', borderRadius: '5px', background: 'var(--gradient-primary)' }}></motion.div>
                </div>
                {completion < 100 && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <AlertCircle size={14} color="var(--accent-secondary)" /> Complete your profile to unlock better job recommendations.
                  </p>
                )}
              </div>

              {/* Skills Chart */}
              <div className="glass" style={{ padding: '30px' }}>
                <h3 style={{ marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px' }}><BarChart3 size={20} color="var(--accent-primary)" /> Skill Matrix</h3>
                <div style={{ width: '100%', height: '250px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                      <PolarGrid stroke="rgba(255,255,255,0.1)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="Student" dataKey="A" stroke="var(--accent-primary)" fill="var(--accent-primary)" fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
              {/* Application Timeline */}
              <div className="glass" style={{ padding: '30px' }}>
                <h3 style={{ marginBottom: '30px' }}>Recent Applications</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                  {applications.slice(0,2).map(app => (
                    <div key={app.id} style={{ borderLeft: '2px solid var(--glass-border)', paddingLeft: '25px', position: 'relative' }}>
                      <div style={{ position: 'absolute', left: '-7px', top: '0', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-primary)', boxShadow: '0 0 15px var(--accent-primary)' }}></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                        <div>
                          <h4 style={{ fontSize: '1.2rem' }}>{app.company}</h4>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{app.role}</p>
                        </div>
                        <span style={{ background: 'rgba(0, 242, 255, 0.1)', color: 'var(--accent-primary)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem' }}>{app.status}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '5px', alignItems: 'center', marginTop: '10px' }}>
                        {app.timeline.map((step, i) => (
                          <React.Fragment key={i}>
                            <div style={{ textAlign: 'center', width: '60px' }}>
                              <div style={{ fontSize: '0.7rem', color: step.completed ? 'var(--accent-primary)' : 'var(--text-muted)' }}>{step.status}</div>
                            </div>
                            {i < app.timeline.length - 1 && <div style={{ flex: 1, height: '2px', background: step.completed ? 'var(--accent-primary)' : 'var(--glass-border)', margin: '0 5px' }}></div>}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Schedule */}
              <div className="glass" style={{ padding: '25px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={18} color="var(--accent-secondary)" /> Schedule</h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <ScheduleItem time="10:00 AM" title="Google OA" type="Coding" />
                  <ScheduleItem time="03:30 PM" title="System Design Class" type="Study" />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: PROFILE EDITING */}
        {activeTab === 'profile' && (
          <motion.div key="profile" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ display: 'grid', gap: '30px' }}>
            
            {/* Header Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
              <button className="btn-outline" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '8px', borderColor: 'rgba(255,68,68,0.5)', color: '#ff4444' }}>
                <LogOut size={16} /> Logout
              </button>
              <button className="btn-primary" onClick={handleSaveProfile} disabled={isSaving} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {isSaving ? <span className="loader"></span> : <Save size={16} />} 
                {isSaving ? 'Saving...' : 'Save Profile'}
              </button>
            </div>

            <div className="responsive-grid">
              {/* Left Col: Basics & Social */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                
                {/* Basic Info */}
                <div className="glass" style={{ padding: '30px' }}>
                  <h3 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Basic Information</h3>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold', position: 'relative', cursor: 'pointer' }}>
                      {profile.name.charAt(0)}
                      <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--bg-dark)', borderRadius: '50%', padding: '5px', border: '1px solid var(--glass-border)' }}>
                        <Camera size={14} />
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Profile Photo</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>JPG, PNG under 5MB</div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gap: '15px' }}>
                    <InputField label="Full Name" name="name" value={profile.name} onChange={handleProfileChange} icon={<User size={16} />} />
                    <InputField label="Email Address" name="email" value={profile.email} onChange={handleProfileChange} type="email" icon={<Mail size={16} />} />
                    <InputField label="Phone Number" name="phone" value={profile.phone} onChange={handleProfileChange} icon={<Phone size={16} />} />
                  </div>
                </div>

                {/* Social Links */}
                <div className="glass" style={{ padding: '30px' }}>
                  <h3 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Online Presence</h3>
                  <div style={{ display: 'grid', gap: '15px' }}>
                    <InputField label="GitHub Profile" name="github" value={profile.github} onChange={handleProfileChange} icon={<Code size={16} />} />
                    <InputField label="LinkedIn Profile" name="linkedin" value={profile.linkedin} onChange={handleProfileChange} icon={<Link size={16} />} />
                  </div>
                </div>

                {/* Account Security */}
                <div className="glass" style={{ padding: '30px' }}>
                  <h3 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Account Security</h3>
                  <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', justifyContent: 'center' }}>
                    <Key size={16} /> Change Password
                  </button>
                </div>
              </div>

              {/* Right Col: Academics & Career */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                
                {/* Academic Info */}
                <div className="glass" style={{ padding: '30px' }}>
                  <h3 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Academic Details</h3>
                  <div style={{ display: 'grid', gap: '15px' }}>
                    <InputField label="College / University" name="college" value={profile.college} onChange={handleProfileChange} icon={<GraduationCap size={16} />} />
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                      <InputField label="Degree" name="degree" value={profile.degree} onChange={handleProfileChange} />
                      <InputField label="Branch" name="branch" value={profile.branch} onChange={handleProfileChange} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                      <InputField label="Semester / Year" name="semester" value={profile.semester} onChange={handleProfileChange} />
                      <InputField label="CGPA" name="cgpa" value={profile.cgpa} onChange={handleProfileChange} />
                    </div>
                  </div>
                </div>

                {/* Career Preferences & Skills */}
                <div className="glass" style={{ padding: '30px' }}>
                  <h3 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Career & Skills</h3>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                    <InputField label="Preferred Job Role" name="preferredRole" value={profile.preferredRole} onChange={handleProfileChange} icon={<Briefcase size={16} />} />
                    <InputField label="Preferred Location" name="preferredLocation" value={profile.preferredLocation} onChange={handleProfileChange} icon={<MapPin size={16} />} />
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Technical Skills</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                      {profile.skills.map(skill => (
                        <span key={skill} style={{ background: 'var(--gradient-primary)', padding: '5px 12px', borderRadius: '15px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                          {skill} <X size={12} style={{ cursor: 'pointer' }} onClick={() => removeSkill(skill)} />
                        </span>
                      ))}
                    </div>
                    <form onSubmit={addSkill} style={{ display: 'flex', gap: '10px' }}>
                      <input 
                        type="text" 
                        value={newSkill} 
                        onChange={(e) => setNewSkill(e.target.value)} 
                        placeholder="Add a skill (e.g. Node.js) and press Enter" 
                        className="form-input" 
                        style={{ flex: 1 }}
                      />
                      <button type="submit" className="btn-outline" style={{ padding: '10px' }}><Plus size={18} /></button>
                    </form>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Resume Document</label>
                    <div style={{ border: '1px dashed var(--glass-border)', padding: '20px', borderRadius: '12px', textAlign: 'center', background: 'rgba(255,255,255,0.02)', cursor: 'pointer' }}>
                      <Upload size={24} color="var(--accent-primary)" style={{ margin: '0 auto 10px auto' }} />
                      <div style={{ fontSize: '0.9rem', marginBottom: '5px' }}>{profile.resume ? profile.resume : 'Click to upload resume'}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PDF format, max 2MB</div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: JOBS */}
        {activeTab === 'jobs' && (
          <motion.div key="jobs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <div className="responsive-grid">
              
              {/* Applied Jobs */}
              <div className="glass" style={{ padding: '30px' }}>
                <h3 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Applied Jobs</h3>
                {applications.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {applications.map(app => (
                      <div key={app.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                          <h4 style={{ fontSize: '1.1rem' }}>{app.role}</h4>
                          <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)' }}>{app.status}</span>
                        </div>
                        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{app.company}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No applied jobs yet.</p>
                )}
              </div>

              {/* Saved Jobs */}
              <div className="glass" style={{ padding: '30px' }}>
                <h3 style={{ marginBottom: '20px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '10px' }}>Saved Jobs</h3>
                {savedJobs.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {savedJobs.map(job => (
                      <div key={job.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>{job.role}</h4>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                          <span>{job.company}</span>
                          <span>{job.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No saved jobs yet.</p>
                )}
              </div>

            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
};

// Reusable Components
const TabButton = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    style={{
      background: active ? 'rgba(0, 242, 255, 0.1)' : 'transparent',
      border: active ? '1px solid rgba(0, 242, 255, 0.3)' : '1px solid transparent',
      color: active ? 'var(--accent-primary)' : 'var(--text-muted)',
      padding: '10px 20px',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      fontSize: '0.95rem',
      transition: 'all 0.3s'
    }}
  >
    {icon} {label}
  </button>
);

const InputField = ({ label, name, value, onChange, type = "text", icon }) => (
  <div>
    <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '8px' }}>{label}</label>
    <div style={{ position: 'relative' }}>
      {icon && <div style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }}>{icon}</div>}
      <input 
        type={type}
        name={name}
        value={value || ''}
        onChange={onChange}
        className="form-input"
        style={{ 
          width: '100%', 
          padding: '12px', 
          paddingLeft: icon ? '40px' : '12px',
          background: 'rgba(0,0,0,0.2)',
          border: '1px solid var(--glass-border)',
          borderRadius: '10px',
          color: 'white'
        }}
      />
    </div>
  </div>
);

const ScheduleItem = ({ time, title, type }) => (
  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
    <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--accent-primary)', width: '60px' }}>{time}</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: '0.85rem' }}>{title}</div>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{type}</div>
    </div>
  </div>
);

export default Dashboard;
