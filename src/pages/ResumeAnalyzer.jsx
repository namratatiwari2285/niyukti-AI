import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2, Target, Type, Sparkles } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

// API Setup (Fallback logic from Chatbot.jsx context)
const API_KEY = "AIzaSyBRnGenaZnFc-a52GwI7O8dOJw6GsPh3vc";
const genAI = new GoogleGenerativeAI(API_KEY);

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setResults(null);
      setError('');
    } else {
      setError('Please upload a valid PDF file.');
    }
  };

  const extractTextFromPDF = async (pdfFile) => {
    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = '';
      
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map(item => item.str).join(' ');
        fullText += pageText + '\n';
      }
      
      return fullText;
    } catch (err) {
      console.error("PDF parsing error:", err);
      throw new Error("Failed to read PDF. Ensure it's not password protected.");
    }
  };

  const analyzeResume = async () => {
    if (!file) return;
    
    setIsAnalyzing(true);
    setError('');
    
    try {
      const resumeText = await extractTextFromPDF(file);
      
      // Analyze with Gemini
      const prompt = `
        You are an expert ATS (Applicant Tracking System) and Technical Recruiter.
        Analyze the following resume text.
        Provide your response EXACTLY in this JSON format, no markdown, no backticks, just the raw JSON object:
        {
          "atsScore": 85,
          "summary": "A brief 2-sentence summary of the resume quality.",
          "missingKeywords": ["GraphQL", "Docker", "CI/CD"],
          "grammarIssues": ["Found a typo in the projects section", "Inconsistent verb tenses used"],
          "projectQuality": "Strong projects but lacking quantifiable metrics.",
          "improvements": ["Add specific metrics to your experience", "Include a link to your GitHub"]
        }
        
        Resume Text:
        """
        ${resumeText}
        """
      `;

      let responseText = '';
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent(prompt);
        responseText = result.response.text();
      } catch (e) {
        console.warn("Fallback to 1.5 flash");
        const fallbackModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await fallbackModel.generateContent(prompt);
        responseText = result.response.text();
      }

      // Clean JSON if model returned markdown
      let cleanJson = responseText.trim();
      if (cleanJson.startsWith('```json')) {
        cleanJson = cleanJson.replace(/```json/g, '').replace(/```/g, '').trim();
      }

      const parsedResults = JSON.parse(cleanJson);
      setResults(parsedResults);

    } catch (err) {
      console.error("Analysis error:", err);
      setError('An error occurred during analysis: ' + err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="container" style={{ paddingBottom: '100px' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.05)', padding: '10px 25px', borderRadius: '30px', border: '1px solid var(--glass-border)', marginBottom: '20px' }}>
          <Sparkles size={18} color="var(--accent-primary)" />
          <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>Powered by Gemini 2.5 Flash</span>
        </div>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '15px' }}>NIYUKTI Resume <span className="gradient-text">Analyzer</span></h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Upload your resume and get instant feedback on ATS compatibility, missing keywords, and formatting.
        </p>
      </div>

      <div className="responsive-grid">
        {/* Upload Section */}
        <div className="glass" style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '350px' }}>
          <input 
            type="file" 
            accept=".pdf" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
          />
          
          {!file ? (
            <motion.div 
              whileHover={{ scale: 1.05 }}
              onClick={() => fileInputRef.current.click()}
              style={{ width: '100%', height: '100%', border: '2px dashed var(--accent-secondary)', borderRadius: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: 'rgba(112, 0, 255, 0.05)', padding: '50px 20px' }}
            >
              <Upload size={50} color="var(--accent-primary)" style={{ marginBottom: '20px' }} />
              <h3 style={{ marginBottom: '10px' }}>Click to Upload Resume</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>PDF files only (Max 5MB)</p>
            </motion.div>
          ) : (
            <div style={{ width: '100%', textAlign: 'center' }}>
              <FileText size={60} color="#00f2ff" style={{ marginBottom: '20px' }} />
              <h3 style={{ marginBottom: '10px' }}>{file.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '30px' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              
              <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                <button className="btn-outline" onClick={() => { setFile(null); setResults(null); }}>Remove</button>
                <button 
                  className="btn-primary" 
                  onClick={analyzeResume}
                  disabled={isAnalyzing}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  {isAnalyzing ? <><Loader2 size={18} className="animate-spin" /> Analyzing...</> : <><Sparkles size={18} /> Analyze Resume</>}
                </button>
              </div>
            </div>
          )}

          {error && <p style={{ color: '#ff4444', marginTop: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertCircle size={16} /> {error}</p>}
        </div>

        {/* Results Section */}
        <div className="glass" style={{ padding: '40px', minHeight: '350px' }}>
          <AnimatePresence mode="wait">
            {!results && !isAnalyzing && (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', textAlign: 'center' }}>
                <Target size={50} style={{ opacity: 0.2, marginBottom: '20px' }} />
                <h3>Awaiting Analysis</h3>
                <p>Upload your resume to see your ATS score and feedback here.</p>
              </motion.div>
            )}

            {isAnalyzing && (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <Loader2 size={50} color="var(--accent-primary)" className="animate-spin" style={{ marginBottom: '20px' }} />
                <h3 className="gradient-text">Gemini is analyzing your resume...</h3>
                <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>Extracting text, checking keywords, evaluating grammar.</p>
              </motion.div>
            )}

            {results && !isAnalyzing && (
              <motion.div key="results" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '30px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '25px' }}>
                  <div style={{ width: '100px', height: '100px', borderRadius: '50%', border: `5px solid ${results.atsScore >= 80 ? '#00ff88' : results.atsScore >= 60 ? '#ffcc00' : '#ff4444'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{results.atsScore}</span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>ATS Match Score</h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{results.summary}</p>
                  </div>
                </div>

                <ResultSection icon={<Target size={18} color="var(--accent-secondary)" />} title="Missing Keywords" items={results.missingKeywords} />
                <ResultSection icon={<Type size={18} color="#ff4444" />} title="Grammar & Formatting" items={results.grammarIssues} type="error" />
                
                <div>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}><CheckCircle2 size={18} color="#00ff88" /> Project Quality</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, padding: '15px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px' }}>{results.projectQuality}</p>
                </div>

                <ResultSection icon={<Sparkles size={18} color="var(--accent-primary)" />} title="Suggested Improvements" items={results.improvements} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const ResultSection = ({ icon, title, items, type = 'info' }) => (
  <div>
    <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }}>{icon} {title}</h4>
    {items && items.length > 0 ? (
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {items.map((item, i) => (
          <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '0.95rem', color: type === 'error' ? '#ffcccc' : 'var(--text-muted)', padding: '10px 15px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
            <span style={{ color: type === 'error' ? '#ff4444' : 'var(--accent-primary)' }}>•</span> {item}
          </li>
        ))}
      </ul>
    ) : (
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>Looks good! No major issues found here.</p>
    )}
  </div>
);

export default ResumeAnalyzer;
