import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      background: '#0f172a', 
      color: '#94a3b8', 
      padding: '15px 20px', 
      marginTop: 'auto', 
      textAlign: 'center',
      fontSize: '0.75rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    }}>
      <p style={{ margin: 0 }}>© 2026 MediAssist AI. All rights reserved. Not a substitute for professional medical advice.</p>
      <p style={{ color: '#ef4444', fontWeight: '500', margin: 0 }}>In case of a medical emergency, call your local emergency services immediately.</p>
    </footer>
  );
};

export default Footer;