import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function DoctorSearch({ onSelectDoctor }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    const { data, error } = await supabase.from('doctors').select('*');
    if (data) setDoctors(data);
    setLoading(false);
  };

  if (loading) return <p>Loading doctors...</p>;

  return (
    <div>
      <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Find a Doctor</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {doctors.map(doc => (
          <div key={doc.id} style={{ background: '#f8fafc', padding: '25px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>{doc.name}</h3>
            <p style={{ color: '#0d9488', fontWeight: '600', marginBottom: '10px' }}>{doc.specialty}</p>
            <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '20px', flex: 1 }}>{doc.bio}</p>
            <button 
              onClick={() => onSelectDoctor(doc)}
              style={{ width: '100%', padding: '12px', background: '#0d9488', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '1rem' }}
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}