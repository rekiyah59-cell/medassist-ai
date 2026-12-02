import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home as HomeIcon } from 'lucide-react';
import { supabase } from '../supabaseClient';

export default function Navbar({ session, role }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav style={{ background: '#0f172a', color: 'white', padding: '15px 30px', position: 'relative', zIndex: 100, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      
      {/* LEFT: Hamburger & Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {session && (
          <button onClick={() => setIsOpen(!isOpen)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        )}
        
        <Link to="/" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0d9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
          </svg>
          <h1 style={{ fontSize: '1.4rem', margin: 0, fontWeight: '700', letterSpacing: '0.5px' }}>MediAssist AI</h1>
        </Link>
      </div>

      {/* RIGHT: Links & Auth Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.9rem' }}>
        <Link to="/" style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
        {/* Symptoms link removed from here */}
        <Link to="/about" style={{ color: '#cbd5e1', textDecoration: 'none' }}>About</Link>
        <Link to="/contact" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Contact</Link>
        
        {session ? (
          <button onClick={handleLogout} style={{ padding: '8px 16px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={{ padding: '8px 16px', background: '#0d9488', color: 'white', textDecoration: 'none', borderRadius: '6px', fontWeight: '600' }}>
            Login / Register
          </Link>
        )}
      </div>

      {/* DROPDOWN MENU (Role-Based) */}
      {isOpen && session && (
        <div style={{ position: 'absolute', top: '100%', left: '0', width: '260px', background: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column' }}>
          
          <Link to="/" onClick={() => setIsOpen(false)} style={linkStyle(location.pathname === '/')}>
            <HomeIcon size={18} style={{ marginRight: '10px', color: '#0d9488' }}/> Home Dashboard
          </Link>

          {role === 'patient' && (
            <Link to="/patient" onClick={() => setIsOpen(false)} style={linkStyle(location.pathname === '/patient')}>
              🧑‍🦽 Patient Portal
            </Link>
          )}
          {role === 'doctor' && (
            <Link to="/doctor" onClick={() => setIsOpen(false)} style={linkStyle(location.pathname === '/doctor')}>
              🩺 Doctor Portal
            </Link>
          )}
          {role === 'admin' && (
            <Link to="/admin" onClick={() => setIsOpen(false)} style={linkStyle(location.pathname === '/admin')}>
              🛡️ Admin Portal
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

const linkStyle = (isActive) => ({
  padding: '15px 20px',
  textDecoration: 'none',
  color: isActive ? '#0d9488' : '#1e293b',
  fontWeight: isActive ? '600' : '400',
  background: isActive ? '#f0fdfa' : 'transparent',
  borderBottom: '1px solid #f1f5f9',
  display: 'flex',
  alignItems: 'center',
  fontSize: '0.95rem'
});