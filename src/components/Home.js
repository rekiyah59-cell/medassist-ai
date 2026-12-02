import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Activity, Users, Bot, Stethoscope } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #f0fdfa 0%, #f8fafc 100%)', 
      minHeight: '100vh', 
      paddingBottom: '80px'
    }}>
      
      {/* 1. HERO SECTION */}
      <div style={{ padding: '80px 20px 60px 20px', textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'inline-block', background: '#ccfbf1', color: '#0f766e', padding: '6px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600', marginBottom: '20px' }}>
          ✨ The Future of Healthcare is Here
        </div>
        <h1 style={{ fontSize: '3.5rem', color: '#0f172a', marginBottom: '24px', fontWeight: '800', letterSpacing: '-1px', lineHeight: '1.2' }}>
          Welcome to <span style={{ color: '#0d9488' }}>MediAssist AI</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#475569', maxWidth: '650px', margin: '0 auto', lineHeight: '1.7' }}>
          Your intelligent healthcare companion. Check symptoms, get instant AI health advice, and connect with top doctors effortlessly.
        </p>
      </div>

      {/* 2. STATS BANNER */}
      <div style={{ background: 'white', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', padding: '30px 20px', marginBottom: '80px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#0d9488', marginBottom: '5px' }}>
              <Users size={20} /> <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>10k+</span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>Patients Served</p>
          </div>
          
          <div style={{ width: '1px', height: '40px', background: '#e2e8f0' }}></div>
          
          {/* ADDED VERIFIED DOCTORS BACK */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#0284c7', marginBottom: '5px' }}>
              <Stethoscope size={20} /> <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>15k+</span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>Verified Doctors</p>
          </div>

          <div style={{ width: '1px', height: '40px', background: '#e2e8f0' }}></div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#db2777', marginBottom: '5px' }}>
              <Bot size={20} /> <span style={{ fontSize: '1.8rem', fontWeight: '800' }}>24/7</span>
            </div>
            <p style={{ color: '#64748b', fontSize: '0.9rem', fontWeight: '500' }}>AI Support</p>
          </div>
        </div>
      </div>

      {/* 3. FEATURE CARDS (Two Cards) */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', color: '#0f172a', marginBottom: '40px' }}>How MediAssist Works</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
          
          <div className="feature-card">
            <div className="icon-wrapper" style={{ background: '#ccfbf1' }}>
              <Activity size={36} color="#0d9488" />
            </div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '15px', color: '#0f172a' }}>1. Check Symptoms</h3>
            <p style={{ color: '#64748b', marginBottom: '25px', lineHeight: '1.6', flex: 1 }}>
              Select your symptoms to get instant, basic health assessments and understand potential conditions.
            </p>
            <Link to="/symptoms" className="feature-link" style={{ color: '#0d9488' }}>
              Check Symptoms <span>→</span>
            </Link>
          </div>

          <div className="feature-card">
            <div className="icon-wrapper" style={{ background: '#e0f2fe' }}>
              <MessageSquare size={36} color="#0284c7" />
            </div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '15px', color: '#0f172a' }}>2. Chat with AI</h3>
            <p style={{ color: '#64748b', marginBottom: '25px', lineHeight: '1.6', flex: 1 }}>
              Discuss your health concerns with our Gemini-powered AI for personalized tips and general wellness advice.
            </p>
            <Link to="/chat" className="feature-link" style={{ color: '#0284c7' }}>
              Start Chatting <span>→</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}