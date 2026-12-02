import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarPlus, ClipboardList } from 'lucide-react';
import SymptomChecker from './SymptomChecker';

export default function PatientDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '60px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      
      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.8rem', color: '#0f172a', marginBottom: '12px', fontWeight: '800', letterSpacing: '-0.5px' }}>
          Patient Portal
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
          Manage your health, check symptoms, and book appointments.
        </p>
      </div>

      {/* Dashboard Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' }}>
        <button 
          onClick={() => navigate('/book-appointment')}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '30px', background: 'white', border: '2px solid #e2e8f0', borderRadius: '16px', cursor: 'pointer', transition: 'all 0.2s' }}
        >
          <CalendarPlus size={40} color="#0d9488" style={{ marginBottom: '15px' }} />
          <h2 style={{ fontSize: '1.3rem', color: '#0f172a', marginBottom: '5px' }}>Book Appointment</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Find a doctor and schedule a visit.</p>
        </button>

        <button 
          onClick={() => navigate('/my-appointments')}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '30px', background: 'white', border: '2px solid #e2e8f0', borderRadius: '16px', cursor: 'pointer', transition: 'all 0.2s' }}
        >
          <ClipboardList size={40} color="#0284c7" style={{ marginBottom: '15px' }} />
          <h2 style={{ fontSize: '1.3rem', color: '#0f172a', marginBottom: '5px' }}>My Appointments</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>View, print, or cancel your bookings.</p>
        </button>
      </div>

      {/* Symptom Checker */}
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1.8rem', color: '#0f172a', marginBottom: '20px' }}>Symptom Checker</h2>
        <div className="card" style={{ padding: '40px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
          <SymptomChecker />
        </div>
      </div>
      
    </div>
  );
}