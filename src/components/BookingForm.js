import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function BookingForm({ doctor, onCancel, onSuccess }) {
  const [appointmentDate, setAppointmentDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    if (!appointmentDate) return;

    setLoading(true);
    setError('');
    
    const { data: { user } } = await supabase.auth.getUser();

    const { error: insertError } = await supabase.from('appointments').insert({
      patient_id: user.id,
      doctor_id: doctor.id,
      appointment_date: new Date(appointmentDate).toISOString(),
      status: 'pending'
    });

    if (insertError) {
      setError('Error booking: ' + insertError.message);
      setLoading(false);
    } else {
      // Navigate back to appointments page upon success
      onSuccess();
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      {error && <div style={{ background: '#fee2e2', color: '#dc2626', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{error}</div>}
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#ccfbf1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
          👨‍⚕️
        </div>
        <div>
          <h3 style={{ fontSize: '1.3rem', margin: 0 }}>{doctor.name}</h3>
          <p style={{ color: '#0d9488', margin: 0, fontWeight: '500' }}>{doctor.specialty}</p>
        </div>
      </div>

      <form onSubmit={handleBookAppointment} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#334155' }}>Select Date & Time</label>
          <input 
            type="datetime-local" 
            value={appointmentDate} 
            onChange={(e) => setAppointmentDate(e.target.value)} 
            required 
            style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
          <button 
            type="submit" 
            disabled={loading} 
            style={{ flex: 1, padding: '16px', background: '#0d9488', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Booking...' : 'Confirm Request'}
          </button>
          <button 
            type="button" 
            onClick={onCancel} 
            style={{ flex: 1, padding: '16px', background: 'white', color: '#64748b', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: '600', fontSize: '1rem', cursor: 'pointer' }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}