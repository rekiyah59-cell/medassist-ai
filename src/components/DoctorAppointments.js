import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAppointments(); }, []);

  const fetchAppointments = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    const { data: doctorData } = await supabase.from('doctors').select('id').eq('user_id', user.id).maybeSingle();
    
    if (!doctorData) { setLoading(false); return; }

    // Fetch appointments AND the patient's name from the profiles table
    const { data } = await supabase
      .from('appointments')
      .select(`
        id, appointment_date, status, patient_id,
        profiles:patient_id ( full_name )
      `)
      .eq('doctor_id', doctorData.id)
      .order('appointment_date', { ascending: true });

    if (data) setAppointments(data);
    setLoading(false);
  };

  const updateStatus = async (id, newStatus) => {
    await supabase.from('appointments').update({ status: newStatus }).eq('id', id);
    fetchAppointments();
  };

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div>
      <h2>Manage Appointments</h2>
      {appointments.length === 0 ? <p>No appointments scheduled.</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
          {appointments.map(appt => (
            <div key={appt.id} style={{ background: 'white', padding: '20px', borderRadius: '10px', borderLeft: `5px solid ${appt.status === 'cancelled' ? '#dc2626' : appt.status === 'confirmed' ? '#0d9488' : '#f59e0b'}` }}>
              <h3>Patient: {appt.profiles?.full_name || 'Unknown Patient'}</h3>
              <p><strong>Date:</strong> {new Date(appt.appointment_date).toLocaleString()}</p>
              <p><strong>Status:</strong> {appt.status}</p>
              
              {appt.status === 'pending' && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button onClick={() => updateStatus(appt.id, 'confirmed')} style={{ padding: '8px 15px', background: '#0d9488', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Accept</button>
                  <button onClick={() => updateStatus(appt.id, 'cancelled')} style={{ padding: '8px 15px', background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '5px', cursor: 'pointer' }}>Decline</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}