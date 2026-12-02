import React, { useState, useEffect } from 'react';
import { AlertCircle, Save, History, Trash2, ChevronDown } from 'lucide-react';
import { supabase } from '../supabaseClient';

const symptomDatabase = {
  fever: { conditions: ['Common Cold', 'Flu', 'COVID-19', 'Infection'], advice: 'Rest, stay hydrated, and monitor your temperature. Seek medical help if fever exceeds 103°F (39.4°C).', severity: 'moderate' },
  headache: { conditions: ['Tension Headache', 'Migraine', 'Dehydration', 'Stress'], advice: 'Rest in a quiet dark room, stay hydrated. See a doctor if persistent or severe.', severity: 'low' },
  cough: { conditions: ['Common Cold', 'Flu', 'Allergies', 'Bronchitis'], advice: 'Stay hydrated, use honey, and rest. Consult a doctor if it lasts more than 2 weeks.', severity: 'low' },
  'sore throat': { conditions: ['Strep Throat', 'Common Cold', 'Tonsillitis'], advice: 'Gargle with warm salt water, stay hydrated. See a doctor if severe.', severity: 'low' },
  'chest pain': { conditions: ['Heart Issue', 'Anxiety', 'Muscle Strain', 'Acid Reflux'], advice: '⚠️ SEEK IMMEDIATE MEDICAL ATTENTION. Chest pain can be serious.', severity: 'high' },
  fatigue: { conditions: ['Anemia', 'Sleep Deprivation', 'Stress', 'Thyroid Issue'], advice: 'Ensure adequate sleep, balanced diet. Consult a doctor if persistent.', severity: 'moderate' },
  nausea: { conditions: ['Food Poisoning', 'Migraine', 'Pregnancy', 'Gastritis'], advice: 'Stay hydrated, eat bland foods. Seek help if persistent vomiting.', severity: 'moderate' },
  'shortness of breath': { conditions: ['Asthma', 'Heart Issue', 'Anxiety', 'Lung Infection'], advice: '⚠️ SEEK IMMEDIATE MEDICAL ATTENTION if severe.', severity: 'high' },
  dizziness: { conditions: ['Low Blood Pressure', 'Dehydration', 'Inner Ear Issue', 'Anemia'], advice: 'Sit or lie down immediately. Stay hydrated. See a doctor if it happens often.', severity: 'moderate' },
  'back pain': { conditions: ['Muscle Strain', 'Poor Posture', 'Herniated Disc', 'Kidney Issue'], advice: 'Rest, apply heat, and maintain good posture. See a doctor if pain is severe or lasts over a week.', severity: 'low' },
  rash: { conditions: ['Allergic Reaction', 'Eczema', 'Heat Rash', 'Infection'], advice: 'Avoid scratching. Keep the area clean and dry. See a doctor if it spreads or comes with fever.', severity: 'low' },
  'loss of appetite': { conditions: ['Stress', 'Depression', 'Digestive Issue', 'Infection'], advice: 'Try small frequent meals. See a doctor if it lasts more than a few days.', severity: 'moderate' }
};

const allSymptoms = Object.keys(symptomDatabase);
const HISTORY_KEY = 'medassist_symptom_history';

const SymptomChecker = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [results, setResults] = useState(null);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; }
  });
  const [showHistory, setShowHistory] = useState(false);
  const [saved, setSaved] = useState(false);
  const [session, setSession] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
  }, []);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  }, [history]);

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
    setResults(null);
    setSaved(false);
  };

  const analyze = () => {
    if (selectedSymptoms.length === 0) return;
    const conditions = new Set();
    const advice = [];
    let maxSeverity = 'low';

    selectedSymptoms.forEach((symptom) => {
      const data = symptomDatabase[symptom];
      if (data) {
        data.conditions.forEach((c) => conditions.add(c));
        advice.push({ symptom, advice: data.advice });
        if (data.severity === 'high') maxSeverity = 'high';
        else if (data.severity === 'moderate' && maxSeverity !== 'high') maxSeverity = 'moderate';
      }
    });

    setResults({ symptoms: [...selectedSymptoms], conditions: Array.from(conditions), advice, severity: maxSeverity });
    setSaved(false);
    setDropdownOpen(false); // Close dropdown after analyzing
  };

  const saveResult = () => {
    if (!results) return;
    const entry = { id: Date.now(), date: new Date().toLocaleString(), symptoms: results.symptoms, severity: results.severity, conditions: results.conditions.slice(0, 5) };
    setHistory((prev) => [entry, ...prev].slice(0, 20)); 
    setSaved(true);
  };

  const clearHistory = () => {
    setHistory([]);
    setShowHistory(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>Symptom Checker</h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem' }}>Select all symptoms you are currently experiencing.</p>
        </div>
        {session && (
          <button className="history-toggle" onClick={() => setShowHistory((v) => !v)}>
            <History size={16} /> History ({history.length})
          </button>
        )}
      </div>

      {showHistory && session && (
        <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', marginBottom: '25px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Saved Results</h3>
            {history.length > 0 && (
              <button onClick={clearHistory} style={{ background: 'transparent', border: 'none', color: '#dc2626', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
                <Trash2 size={14} /> Clear all
              </button>
            )}
          </div>
          {history.length === 0 ? <p style={{ color: '#64748b', fontSize: '0.9rem' }}>No saved results yet.</p> : (
            history.map((entry) => (
              <div key={entry.id} style={{ background: 'white', padding: '12px', borderRadius: '8px', marginBottom: '10px', borderLeft: `4px solid ${entry.severity === 'high' ? '#dc2626' : entry.severity === 'moderate' ? '#f59e0b' : '#0d9488'}` }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>{entry.date}</div>
                <div style={{ textTransform: 'capitalize', fontSize: '0.95rem', marginBottom: '4px', fontWeight: '500' }}>{entry.symptoms.join(', ')}</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#64748b' }}>Severity: {entry.severity}</div>
              </div>
            ))
          )}
        </div>
      )}

      {/* DROPDOWN MENU FOR SYMPTOMS */}
      <div style={{ position: 'relative', marginBottom: '25px' }}>
        <button 
          onClick={() => setDropdownOpen(!dropdownOpen)}
          style={{ 
            width: '100%', 
            padding: '16px 20px', 
            background: 'white', 
            border: '2px solid #cbd5e1', 
            borderRadius: '12px', 
            fontSize: '1rem', 
            color: '#1e293b', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          {selectedSymptoms.length === 0 ? "Select Symptoms..." : `${selectedSymptoms.length} symptom(s) selected`}
          <ChevronDown size={20} />
        </button>

        {dropdownOpen && (
          <div style={{ 
            position: 'absolute', 
            top: '110%', 
            left: 0, 
            right: 0, 
            background: 'white', 
            border: '1px solid #e2e8f0', 
            borderRadius: '12px', 
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
            zIndex: 10,
            maxHeight: '300px',
            overflowY: 'auto',
            padding: '10px'
          }}>
            {allSymptoms.map((symptom) => (
              <label 
                key={symptom} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  padding: '12px', 
                  cursor: 'pointer',
                  borderBottom: '1px solid #f1f5f9',
                  borderRadius: '8px',
                  transition: 'background 0.2s',
                  background: selectedSymptoms.includes(symptom) ? '#f0fdfa' : 'transparent',
                  textTransform: 'capitalize',
                  fontWeight: selectedSymptoms.includes(symptom) ? '600' : '400',
                  color: selectedSymptoms.includes(symptom) ? '#0d9488' : '#334155'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}
                onMouseLeave={(e) => e.currentTarget.style.background = selectedSymptoms.includes(symptom) ? '#f0fdfa' : 'transparent'}
              >
                <input 
                  type="checkbox" 
                  checked={selectedSymptoms.includes(symptom)}
                  onChange={() => toggleSymptom(symptom)}
                  style={{ marginRight: '15px', width: '18px', height: '18px', accentColor: '#0d9488', cursor: 'pointer' }}
                />
                {symptom}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* ANALYZE BUTTON */}
      <button 
        onClick={analyze}
        disabled={selectedSymptoms.length === 0}
        style={{ 
          width: '100%', 
          padding: '18px', 
          background: selectedSymptoms.length === 0 ? '#cbd5e1' : 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)', 
          color: 'white', 
          border: 'none', 
          borderRadius: '12px', 
          fontSize: '1.1rem', 
          fontWeight: '700', 
          cursor: selectedSymptoms.length === 0 ? 'not-allowed' : 'pointer',
          boxShadow: selectedSymptoms.length === 0 ? 'none' : '0 4px 15px rgba(13, 148, 136, 0.3)',
          transition: 'all 0.2s',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px'
        }}
      >
        Analyze Symptoms
      </button>

      {/* RESULTS */}
      {results && (
        <div style={{ marginTop: '30px', padding: '25px', borderRadius: '12px', background: results.severity === 'high' ? '#fef2f2' : results.severity === 'moderate' ? '#fffbeb' : '#f0fdfa', borderLeft: `5px solid ${results.severity === 'high' ? '#dc2626' : results.severity === 'moderate' ? '#f59e0b' : '#0d9488'}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', background: 'white', padding: '12px', borderRadius: '8px' }}>
            <AlertCircle size={24} color={results.severity === 'high' ? '#dc2626' : results.severity === 'moderate' ? '#f59e0b' : '#0d9488'} />
            <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>
              Severity: <strong style={{ color: results.severity === 'high' ? '#dc2626' : results.severity === 'moderate' ? '#f59e0b' : '#0d9488' }}>{results.severity.toUpperCase()}</strong>
            </span>
          </div>

          <h3 style={{ marginBottom: '12px', fontSize: '1.1rem' }}>Possible Conditions</h3>
          <ul style={{ paddingLeft: '24px', marginBottom: '25px', color: '#334155', lineHeight: '1.6' }}>
            {results.conditions.map((c, i) => <li key={i}>{c}</li>)}
          </ul>

          <h3 style={{ marginBottom: '12px', fontSize: '1.1rem' }}>Advice</h3>
          {results.advice.map((a, i) => (
            <div key={i} style={{ background: 'white', padding: '15px', borderRadius: '8px', marginBottom: '10px', fontSize: '0.95rem', color: '#334155', lineHeight: '1.5' }}>
              <strong style={{ textTransform: 'capitalize' }}>{a.symptom}:</strong> {a.advice}
            </div>
          ))}

          {session && (
            <button 
              onClick={saveResult} 
              disabled={saved}
              style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', padding: '14px', background: saved ? '#f1f5f9' : 'white', color: saved ? '#94a3b8' : '#0d9488', border: `2px solid ${saved ? '#e2e8f0' : '#0d9488'}`, borderRadius: '8px', cursor: saved ? 'default' : 'pointer', fontWeight: '600', fontSize: '1rem', transition: 'all 0.2s' }}
            >
              <Save size={18} /> {saved ? 'Saved to History ✓' : 'Save Result'}
            </button>
          )}

          <div style={{ marginTop: '20px', padding: '15px', background: '#fef3c7', borderRadius: '8px', fontSize: '0.9rem', color: '#92400e', lineHeight: '1.5' }}>
            ⚠️ This is not a medical diagnosis. Always consult a healthcare professional for accurate medical advice.
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;