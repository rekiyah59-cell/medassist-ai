import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function DoctorPatientRecords() {
  const [records, setRecords] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedAppt, setSelectedAppt] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [prescription, setPrescription] = useState('');
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    const { data: doctorData } = await supabase.from('doctors').select('id').eq('user_id', user.id).single();
    if (!doctorData) return;

    const { data: recData } = await supabase.from('medical_records').select('*').eq('doctor_id', doctorData.id).order('created_at', { ascending: false });
    if (recData) setRecords(recData);

    const { data: apptData } = await supabase.from('appointments').select('id, patient_id, appointment_date').eq('doctor_id', doctorData.id).eq('status', 'confirmed');
    if (apptData) setAppointments(apptData);
  };

  const handleSubmitRecord = async (e) => {
    e.preventDefault();
    if (!selectedAppt) return alert('Select an appointment');
    
    const appt = appointments.find(a => a.id === selectedAppt);
    const { data: { user } } = await supabase.auth.getUser();
    const { data: doctorData } = await supabase.from('doctors').select('id').eq('user_id', user.id).single();

    const { error } = await supabase.from('medical_records').insert({
      patient_id: appt.patient_id,
      doctor_id: doctorData.id,
      appointment_id: appt.id,
      diagnosis, prescription, notes
    });

    if (error) setMessage('Error saving: ' + error.message);
    else {
      setMessage('Record saved successfully!');
      setDiagnosis(''); setPrescription(''); setNotes(''); setSelectedAppt('');
      fetchData();
    }
  };

  return (
    <div>
      <h2>Patient Records</h2>
      <div style={{ background: 'white', padding: '20px', borderRadius: '10px', marginBottom: '30px' }}>
        <h3>Add New Consultation Record</h3>
        {message && <p style={{ color: 'green' }}>{message}</p>}
        <form onSubmit={handleSubmitRecord} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '500px' }}>
          <select value={selectedAppt} onChange={(e) => setSelectedAppt(e.target.value)} required style={{ padding: '10px' }}>
            <option value="">-- Select Confirmed Appointment --</option>
            {appointments.map(a => (
              <option key={a.id} value={a.id}>Patient: {a.patient_id.substring(0, 8)}... on {new Date(a.appointment_date).toLocaleDateString()}</option>
            ))}
          </select>
          <input type="text" placeholder="Diagnosis" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} required style={{ padding: '10px' }} />
          <input type="text" placeholder="Prescription" value={prescription} onChange={(e) => setPrescription(e.target.value)} style={{ padding: '10px' }} />
          <textarea placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows="3" style={{ padding: '10px' }} />
          <button type="submit" style={{ padding: '10px', background: '#0d9488', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Save Record</button>
        </form>
      </div>

      <h3>Medical History</h3>
      {records.length === 0 ? <p>No records found.</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {records.map(rec => (
            <div key={rec.id} style={{ background: '#f8fafc', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <p style={{ fontSize: '0.8rem', color: '#666' }}>Date: {new Date(rec.created_at).toLocaleString()}</p>
              <p><strong>Patient ID:</strong> {rec.patient_id.substring(0, 8)}...</p>
              <p><strong>Diagnosis:</strong> {rec.diagnosis}</p>
              <p><strong>Prescription:</strong> {rec.prescription}</p>
              <p><strong>Notes:</strong> {rec.notes}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}