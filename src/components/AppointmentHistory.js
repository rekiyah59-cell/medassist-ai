import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function AppointmentHistory() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        id,
        appointment_date,
        status,
        doctors ( name, specialty )
      `)
      .eq('patient_id', user.id)
      .order('appointment_date', { ascending: false });

    if (data) setAppointments(data);
    setLoading(false);
  };

  const cancelAppointment = async (e, id) => {
    e.stopPropagation(); // Prevents the card click event from firing
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    
    const { error } = await supabase
      .from('appointments')
      .update({ status: 'cancelled' })
      .eq('id', id);

    if (!error) fetchAppointments();
  };

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', color: '#0f172a', marginBottom: '10px', fontWeight: '800' }}>My Appointment History</h1>
        <p style={{ color: '#64748b', fontSize: '1rem' }}>Click on any appointment to view and print the document.</p>
      </div>

      {appointments.length === 0 ? (
        <p>No appointments found. Book one with a doctor!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {appointments.map(appt => (
            <div 
              key={appt.id} 
              onClick={() => navigate(`/appointment/${appt.id}`)}
              style={{ 
                background: 'white', 
                padding: '20px', 
                borderRadius: '10px', 
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                borderLeft: `5px solid ${appt.status === 'cancelled' ? '#dc2626' : appt.status === 'confirmed' ? '#0d9488' : '#f59e0b'}`,
                transition: 'transform 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <h3>{appt.doctors.name} <span style={{ fontSize: '0.8rem', color: '#666' }}>({appt.doctors.specialty})</span></h3>
              <p><strong>Date:</strong> {new Date(appt.appointment_date).toLocaleString()}</p>
              <p><strong>Status:</strong> <span style={{ textTransform: 'capitalize', fontWeight: 'bold' }}>{appt.status}</span></p>
              
              {appt.status === 'pending' && (
                <button 
                  onClick={(e) => cancelAppointment(e, appt.id)} 
                  style={{ marginTop: '10px', padding: '8px 15px', background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '5px', cursor: 'pointer' }}
                >
                  Cancel Appointment
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}