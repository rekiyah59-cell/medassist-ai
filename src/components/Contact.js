import React from 'react';

export default function Contact() {
  return (
    <div style={{ padding: '60px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ color: '#0d9488', marginBottom: '20px' }}>Contact Us</h1>
      <div className="card">
        <p><strong>Email:</strong> support@medassist.ai</p>
        <p><strong>Phone:</strong> +(234) 8167345486</p>
        <p><strong>Address:</strong> 123 Health Tech Block C, Medical City, Abuja, MC 10101</p>
        <p style={{ marginTop: '20px', color: '#64748b' }}>
          If this is a medical emergency, please call your local emergency services immediately.
        </p>
      </div>
    </div>
  );
}