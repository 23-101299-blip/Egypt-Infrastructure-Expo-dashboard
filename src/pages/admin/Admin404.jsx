import React from 'react';
import { HardHat, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import './AdminError.css';

const Admin404 = () => {
  return (
    <div className="error-page">
      <div className="error-container">
        <div className="error-icon-wrapper orange">
          <HardHat size={48} color="#FF5B14" />
        </div>
        <div className="error-badge orange">
          <span className="triangle-warning">⚠</span> SECTOR UNDER CONSTRUCTION
        </div>
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Module Not Found</h2>
        <p className="error-desc">
          The structural plans for this page are missing from our blueprints. It might have been moved, deleted, or is currently undergoing heavy maintenance.
        </p>
        <Link to="/admin" className="btn-primary" style={{textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px'}}>
          <ArrowLeft size={16} /> Return to Command Center
        </Link>
      </div>
    </div>
  );
};

export default Admin404;
