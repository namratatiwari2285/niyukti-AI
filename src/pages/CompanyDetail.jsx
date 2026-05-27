import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, Users, MapPin, Globe, Briefcase, Cpu, Coffee, DollarSign, ArrowLeft } from 'lucide-react';

const COMPANIES_INFO = {
  'Google': {
    description: 'Google is a global leader in technology, focusing on search, advertising, cloud computing, and more.',
    techStack: ['Python', 'C++', 'Go', 'Java', 'TensorFlow', 'Kubernetes'],
    perks: ['Free Gourmet Meals', 'On-site Gyms', 'Generous Parental Leave', 'Hybrid Work'],
    salary: '$120k - $350k',
    employees: '150,000+',
    headquarters: 'Mountain View, CA'
  },
  'Meta': {
    description: 'Meta builds technologies that help people connect, find communities, and grow businesses.',
    techStack: ['React', 'PHP (Hack)', 'PyTorch', 'C++', 'Rust'],
    perks: ['Wellness Stipends', 'Remote-friendly', 'Learning Credits', 'Open Vacations'],
    salary: '$110k - $320k',
    employees: '70,000+',
    headquarters: 'Menlo Park, CA'
  }
};

const CompanyDetail = () => {
  const { name } = useParams();
  const company = COMPANIES_INFO[name] || COMPANIES_INFO['Google'];

  return (
    <div className="container">
      <Link to="/jobs" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '40px' }}>
        <ArrowLeft size={20} /> Back to Jobs
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
        {/* Main Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass" style={{ padding: '50px' }}>
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', marginBottom: '40px' }}>
              <div style={{ width: '100px', height: '100px', background: 'var(--gradient-primary)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold', color: 'white' }}>
                {name.charAt(0)}
              </div>
              <div>
                <h1 style={{ fontSize: '3rem', marginBottom: '5px' }}>{name}</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Working at the forefront of innovation.</p>
              </div>
            </div>
            <h3 style={{ marginBottom: '20px' }}>About {name}</h3>
            <p style={{ lineHeight: 1.8, color: 'var(--text-muted)', fontSize: '1.1rem' }}>{company.description}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass" style={{ padding: '50px' }}>
            <h3 style={{ marginBottom: '30px' }}>Tech Stack</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
              {company.techStack.map(tech => (
                <span key={tech} className="glass" style={{ padding: '10px 25px', borderRadius: '15px', border: '1px solid var(--glass-border)', fontSize: '1rem' }}>
                  <Cpu size={16} style={{ marginRight: '10px', verticalAlign: 'middle' }} /> {tech}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass" style={{ padding: '50px' }}>
            <h3 style={{ marginBottom: '30px' }}>Perks & Benefits</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {company.perks.map(perk => (
                <div key={perk} style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                  <Coffee size={20} color="var(--accent-primary)" />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '25px' }}>Company Stats</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <SidebarStat icon={<MapPin size={18} />} label="Headquarters" value={company.headquarters} />
              <SidebarStat icon={<Users size={18} />} label="Employees" value={company.employees} />
              <SidebarStat icon={<DollarSign size={18} />} label="Avg. Salary" value={company.salary} />
              <SidebarStat icon={<Globe size={18} />} label="Website" value={`${name.toLowerCase()}.com`} />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="glass" style={{ padding: '30px', textAlign: 'center' }}>
            <Briefcase size={40} color="var(--accent-primary)" style={{ marginBottom: '20px' }} />
            <h4 style={{ marginBottom: '15px' }}>Interested in {name}?</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '25px' }}>Check out the latest openings and start your application today.</p>
            <Link to="/jobs" className="btn-primary" style={{ width: '100%', display: 'block' }}>View Openings</Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const SidebarStat = ({ icon, label, value }) => (
  <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
    <div style={{ color: 'var(--accent-secondary)' }}>{icon}</div>
    <div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</div>
      <div style={{ fontWeight: '600' }}>{value}</div>
    </div>
  </div>
);

export default CompanyDetail;
