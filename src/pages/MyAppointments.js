import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import AppointmentHistory from '../components/AppointmentHistory';

export default function MyAppointments() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '60px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Hide this header when printing */}
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <button 
          onClick={() => navigate('/patient')}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: '#0d9488', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}
        >
          <ArrowLeft size={20} /> Back to Portal
        </button>

        <button 
          onClick={() => window.print()}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#0f172a', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}
        >
          <Printer size={18} /> Print Records
        </button>
      </div>

      {/* Only this part will print */}
      <div className="printable-area">
        <div style={{ marginBottom: '30px', textAlign: 'center' }} className="no-print">
          <h1 style={{ fontSize: '2.5rem', color: '#0f172a', marginBottom: '10px', fontWeight: '800' }}>My Appointments</h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>View and manage your medical schedule.</p>
        </div>

        <div className="card" style={{ padding: '40px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <AppointmentHistory />
        </div>
      </div>

    </div>
  );
}