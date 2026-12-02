import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './supabaseClient';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import AdminDashboard from './components/AdminDashboard';
import ChatBot from './components/ChatBot';
import SymptomsPage from './components/SymptomsPage';
import Footer from './components/Footer';

// Import the new pages
import BookAppointment from './pages/BookAppointment';
import MyAppointments from './pages/MyAppointments';
import AppointmentDetails from './pages/AppointmentDetails';

function Layout({ children, session, role }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f8fafc' }}>
      <Navbar session={session} role={role} />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

function App() {
  const [session, setSession] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchRole(session.user.id);
      else setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchRole(session.user.id);
      else {
        setRole(null);
        setLoading(false);
      }
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  const fetchRole = async (userId) => {
    const { data: doctor } = await supabase.from('doctors').select('id').eq('user_id', userId).maybeSingle(); 
    if (doctor) { setRole('doctor'); setLoading(false); return; }

    const { data: { user } } = await supabase.auth.getUser();
    if (user?.email === 'admin@medassist.com') { setRole('admin'); setLoading(false); return; }

    setRole('patient');
    setLoading(false);
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px', fontSize: '1.2rem' }}>Loading MediAssist AI...</div>;

  return (
    <Router>
      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Layout session={session} role={role}><Home /></Layout>} />
        <Route path="/about" element={<Layout session={session} role={role}><About /></Layout>} />
        <Route path="/contact" element={<Layout session={session} role={role}><Contact /></Layout>} />
        <Route path="/login" element={<Layout session={session} role={role}>{!session ? <Login /> : <Navigate to="/" />}</Layout>} />
        
        <Route path="/symptoms" element={<Layout session={session} role={role}><SymptomsPage /></Layout>} />
        <Route path="/chat" element={
          <Layout session={session} role={role}>
            <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}><ChatBot /></div>
          </Layout>
        } />
        
        {/* PROTECTED ROUTES */}
        <Route path="/patient" element={
          !session ? <Navigate to="/login" /> : 
          role !== 'patient' ? <Navigate to="/" /> : 
          <Layout session={session} role={role}><PatientDashboard /></Layout>
        } />

        <Route path="/book-appointment" element={
          !session ? <Navigate to="/login" /> : 
          role !== 'patient' ? <Navigate to="/" /> : 
          <Layout session={session} role={role}><BookAppointment /></Layout>
        } />

        <Route path="/my-appointments" element={
          !session ? <Navigate to="/login" /> : 
          role !== 'patient' ? <Navigate to="/" /> : 
          <Layout session={session} role={role}><MyAppointments /></Layout>
        } />

        <Route path="/appointment/:id" element={
          !session ? <Navigate to="/login" /> : 
          role !== 'patient' ? <Navigate to="/" /> : 
          <Layout session={session} role={role}><AppointmentDetails /></Layout>
        } />

        <Route path="/doctor" element={
          !session ? <Navigate to="/login" /> : 
          role !== 'doctor' ? <Navigate to="/" /> : 
          <Layout session={session} role={role}><DoctorDashboard /></Layout>
        } />

        <Route path="/admin" element={
          !session ? <Navigate to="/login" /> : 
          role !== 'admin' ? <Navigate to="/" /> : 
          <Layout session={session} role={role}><AdminDashboard /></Layout>
        } />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;