import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('patient'); // NEW: Default to patient
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [message, setMessage] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    if (isRegister) {
      // Pass the full_name and role in the data object
      const { error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: { 
          data: { 
            full_name: fullName,
            role: role // Save the selected role
          } 
        }
      });
      if (error) setMessage(error.message);
      else setMessage('Registration successful! You can now log in.');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMessage(`Login failed: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '30px', background: 'white', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', color: '#0d9488', marginBottom: '20px' }}>{isRegister ? 'Register New User' : 'Login'}</h2>
      {message && <p style={{ color: message.includes('successful') ? 'green' : 'red', marginBottom: '15px', textAlign: 'center', fontSize: '0.9rem' }}>{message}</p>}
      
      <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {isRegister && (
          <>
            <input 
              type="text" 
              placeholder="Full Name" 
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)} 
              required 
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
            />
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc', background: 'white' }}
            >
              <option value="patient">I am a Patient</option>
              <option value="doctor">I am a Doctor</option>
            </select>
          </>
        )}
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <button 
          type="submit" 
          disabled={loading} 
          style={{ padding: '12px', background: '#0d9488', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          {loading ? 'Processing...' : (isRegister ? 'Sign Up' : 'Sign In')}
        </button>
      </form>

      <p 
        style={{ marginTop: '20px', cursor: 'pointer', color: '#0d9488', textAlign: 'center', fontSize: '0.9rem' }} 
        onClick={() => { setIsRegister(!isRegister); setMessage(''); }}
      >
        {isRegister ? 'Already have an account? Login' : 'Need an account? Register'}
      </p>
    </div>
  );
}