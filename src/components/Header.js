import React from 'react';
import { Activity } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Activity size={32} />
        <h1>MedAssist AI</h1>
      </div>
      <p className="tagline">Your personal health assistant</p>
    </header>
  );
};

export default Header;