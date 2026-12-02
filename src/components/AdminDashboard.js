import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0 });
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAdminData(); }, []);

  const fetchAdminData = async () => {
    const { data: docData } = await supabase.from('doctors').select('*');
    if (docData) setDoctors(docData);

    const { data: apptData } = await supabase
      .from('appointments')
      .select(`id, appointment_date, status, patient_id, doctors ( name )`)
      .order('appointment_date', { ascending: false });
    if (apptData) setAppointments(apptData);

    const uniquePatients = new Set(apptData?.map(a => a.patient_id)).size;

    setStats({
      doctors: docData?.length || 0,
      appointments: apptData?.length || 0,
      patients: uniquePatients
    });
    setLoading(false);
  };

  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading Admin Data...</div>;

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', color: '#0f172a', marginBottom: '8px' }}>Admin Overview</h1>
        <p style={{ color: '#64748b', fontSize: '1rem' }}>System statistics and platform management.</p>
      </div>

      {/* STATISTICS CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div className="card" style={{ borderLeft: '5px solid #0d9488', padding: '20px' }}>
          <h3 style={{ color: '#64748b', margin: '0 0 10px 0', fontSize: '0.9rem', textTransform: 'uppercase' }}>Total Doctors</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '700', margin: 0 }}>{stats.doctors}</p>
        </div>
        <div className="card" style={{ borderLeft: '5px solid #0284c7', padding: '20px' }}>
          <h3 style={{ color: '#64748b', margin: '0 0 10px 0', fontSize: '0.9rem', textTransform: 'uppercase' }}>Active Patients</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '700', margin: 0 }}>{stats.patients}</p>
        </div>
        <div className="card" style={{ borderLeft: '5px solid #f59e0b', padding: '20px' }}>
          <h3 style={{ color: '#64748b', margin: '0 0 10px 0', fontSize: '0.9rem', textTransform: 'uppercase' }}>Total Appointments</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '700', margin: 0 }}>{stats.appointments}</p>
        </div>
      </div>

      {/* LISTS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
        
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Registered Doctors</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {doctors.map(doc => (
              <li key={doc.id} style={{ padding: '15px 0', borderBottom: '1px solid #f1f5f9' }}>
                <strong>{doc.name}</strong><br />
                <span style={{ color: '#64748b', fontSize: '0.9rem' }}>{doc.specialty}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Recent Appointments</h2>
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {appointments.map(appt => (
              <div key={appt.id} style={{ padding: '15px 0', borderBottom: '1px solid #f1f5f9' }}>
                <p style={{ margin: '0 0 5px 0' }}><strong>{appt.doctors?.name || 'Unknown Doctor'}</strong></p>
                <p style={{ margin: 0, fontSize: '0.85rem', color: '#64748b' }}>
                  {new Date(appt.appointment_date).toLocaleDateString()}
                </p>
                <span style={{ 
                  display: 'inline-block', marginTop: '8px', padding: '4px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600',
                  background: appt.status === 'confirmed' ? '#ccfbf1' : appt.status === 'cancelled' ? '#fee2e2' : '#fef3c7',
                  color: appt.status === 'confirmed' ? '#0f766e' : appt.status === 'cancelled' ? '#b91c1c' : '#b45309'
                }}>
                  {appt.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}