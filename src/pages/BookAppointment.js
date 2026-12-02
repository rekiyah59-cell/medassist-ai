import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DoctorSearch from '../components/DoctorSearch';
import BookingForm from '../components/BookingForm'; // We will create this next

export default function BookAppointment() {
  const navigate = useNavigate();
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  return (
    <div style={{ padding: '60px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Back Button - Changes destination based on if a doctor is selected */}
      <button 
        onClick={() => selectedDoctor ? setSelectedDoctor(null) : navigate('/patient')}
        style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: '#0d9488', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', marginBottom: '20px' }}
      >
        <ArrowLeft size={20} /> {selectedDoctor ? 'Back to Doctors' : 'Back to Portal'}
      </button>

      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#0f172a', marginBottom: '10px', fontWeight: '800' }}>
          {selectedDoctor ? `Book with ${selectedDoctor.name}` : 'Book Appointment'}
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
          {selectedDoctor ? 'Select a date and time for your visit.' : 'Select a doctor and schedule your visit.'}
        </p>
      </div>

      <div className="card" style={{ padding: '40px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
        {/* Conditionally render either the Doctor List or the Booking Form */}
        {selectedDoctor ? (
          <BookingForm 
            doctor={selectedDoctor} 
            onCancel={() => setSelectedDoctor(null)} 
            onSuccess={() => navigate('/my-appointments')} 
          />
        ) : (
          <DoctorSearch onSelectDoctor={(doc) => setSelectedDoctor(doc)} />
        )}
      </div>

    </div>
  );
}