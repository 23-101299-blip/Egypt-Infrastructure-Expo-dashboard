import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import './Topbar.css';

const Topbar = () => {
  const [time, setTime] = useState(new Date().toISOString().substring(11, 19));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toISOString().substring(11, 19));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="admin-topbar">
      <div className="topbar-left">
        <div className="logo-container">
          <div className="logo-icon">
            <Building2 size={24} color="#000" />
          </div>
          <div className="logo-text">
            <span className="logo-title">EIE 26</span>
            <span className="logo-subtitle">COMMAND CENTER</span>
          </div>
        </div>
        <div className="system-status">
          <span className="status-indicator live"></span>
          <span className="status-text">LIVE</span>
          <span className="separator">|</span>
          <span className="status-text">SYS_STATUS: NOMINAL</span>
          <span className="separator">|</span>
          <span className="status-text">UPLINK: ACTIVE</span>
        </div>
      </div>
      
      <div className="topbar-right">
        <span className="clock">{time} UTC</span>
        <Link to="/" className="exit-link">EXIT TO SITE ↗</Link>
        <div className="avatar">
          AD
          <span className="avatar-dot"></span>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
