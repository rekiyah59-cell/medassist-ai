import React from 'react';
import SymptomChecker from './SymptomChecker';

export default function SymptomsPage() {
  return (
    <div style={{ padding: '60px 20px', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }} className="card">
        <SymptomChecker />
      </div>
    </div>
  );
}