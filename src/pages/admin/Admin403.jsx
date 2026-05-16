import React from 'react';
import { ShieldAlert, ArrowLeft, Key } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './AdminError.css';

const Admin403 = () => {
  const navigate = useNavigate();

  return (
    <div className="error-page">
      <div className="error-container">
        <div className="error-icon-wrapper red">
          <ShieldAlert size={48} color="#ef4444" />
        </div>
        <div className="error-badge red">
          <Key size={14} /> SECURITY CLEARANCE REQUIRED
        </div>
        <h2 className="error-title" style={{fontSize: '3rem', marginTop: '1rem'}}>Access Denied</h2>
        <p className="error-desc" style={{marginBottom: '2rem'}}>
          Your credentials do not grant access to this sector of the command center. If you believe this is an error, please request elevated permissions from the platform administrator.
        </p>
        <div className="error-actions">
          <button className="btn-secondary" style={{padding: '12px 24px'}}><Key size={16}/> Request Access</button>
          <button className="btn-primary" onClick={() => navigate(-1)} style={{display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px'}}>
            <ArrowLeft size={16} /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Admin403;
