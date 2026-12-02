import React, { useState } from 'react';
import DoctorAppointments from './DoctorAppointments';
import DoctorPatientRecords from './DoctorPatientRecords';

export default function DoctorDashboard() {
  const [activeView, setActiveView] = useState('appointments');

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', color: '#0f172a', marginBottom: '8px' }}>Doctor Portal</h1>
        <p style={{ color: '#64748b', fontSize: '1rem' }}>Manage your appointments and update patient records.</p>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '10px', borderBottom: '2px solid #e2e8f0', marginBottom: '30px', overflowX: 'auto', paddingBottom: '10px' }}>
        <button className={`tab-btn ${activeView === 'appointments' ? 'active' : ''}`} onClick={() => setActiveView('appointments')}>
          📅 Manage Appointments
        </button>
        <button className={`tab-btn ${activeView === 'records' ? 'active' : ''}`} onClick={() => setActiveView('records')}>
          📋 Patient Records
        </button>
      </div>

      {/* Main Content Area */}
      <div className="card" style={{ minHeight: '60vh', padding: '30px' }}>
        {activeView === 'appointments' && <DoctorAppointments />}
        {activeView === 'records' && <DoctorPatientRecords />}
      </div>
      
    </div>
  );
}