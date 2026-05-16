import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Shield, Bell, CheckCircle } from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('General');

  return (
    <div className="admin-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Platform Settings</h1>
          <p className="page-subtitle">Configure global variables for the website and mobile app.</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">
            <CheckCircle size={16} /> Save Changes
          </button>
        </div>
      </header>

      <div className="settings-layout">
        <aside className="settings-sidebar">
          <nav className="settings-nav">
            <button className={`settings-nav-item ${activeTab === 'General' ? 'active' : ''}`} onClick={() => setActiveTab('General')}>
              <SettingsIcon size={18} /> General Setup
            </button>
            <button className={`settings-nav-item ${activeTab === 'Security' ? 'active' : ''}`} onClick={() => setActiveTab('Security')}>
              <Shield size={18} /> Security & Access
            </button>
            <button className={`settings-nav-item ${activeTab === 'Notifications' ? 'active' : ''}`} onClick={() => setActiveTab('Notifications')}>
              <Bell size={18} /> Notifications
            </button>
            <button className={`settings-nav-item ${activeTab === 'Profile' ? 'active' : ''}`} onClick={() => setActiveTab('Profile')}>
              <User size={18} /> Admin Profile
            </button>
          </nav>
        </aside>

        <div className="settings-content">
          <div className="card settings-card">
            <h2 className="settings-section-title">General Information</h2>
            <p className="settings-section-desc">These settings affect both the main website and the command center.</p>
            
            <div className="settings-form">
              <div className="form-group">
                <label>Platform Name</label>
                <input type="text" className="form-input" defaultValue="Egypt Infrastructure Expo Platform" />
              </div>
              <div className="form-group">
                <label>Support Email Address</label>
                <input type="email" className="form-input" defaultValue="admin@egyptinfra.com" />
              </div>

              <div className="settings-divider"></div>
              <h3 className="settings-subsection-title">Global Toggles</h3>

              <div className="toggle-row">
                <div className="toggle-info">
                  <span className="toggle-label">Registration Portal</span>
                  <span className="toggle-desc">Allow new users to register for the event.</span>
                </div>
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-row">
                <div className="toggle-info">
                  <span className="toggle-label">Maintenance Mode</span>
                  <span className="toggle-desc">Take the public website offline for updates.</span>
                </div>
                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
