import React, { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Clock, MapPin, Edit2, Trash2, X, Check } from 'lucide-react';
import './Agenda.css';

const Agenda = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [showModal, setShowModal] = useState(false);
  
  // Mock Data
  const sessions = [
    { id: 1, session_name: 'The Future of Smart Cities in Egypt', session_category: 'Keynote', session_date: '2026-10-15', session_time: '09:00 AM', speaker: 'Dr. Tarek Shawki' },
    { id: 2, session_name: 'Sustainable Infrastructure & Green Energy', session_category: 'Panel', session_date: '2026-10-15', session_time: '11:30 AM', speaker: 'Eng. Khaled Abbas' },
    { id: 3, session_name: 'High-Speed Rail Network Updates', session_category: 'Presentation', session_date: '2026-10-16', session_time: '02:00 PM', speaker: 'General Kamel El Wazir' },
    { id: 4, session_name: 'Digital Transformation in Governance', session_category: 'Keynote', session_date: '2026-10-16', session_time: '04:30 PM', speaker: 'Dr. Amr Talaat' },
  ];

  const filtered = activeTab === 'All' ? sessions : sessions.filter(s => s.session_category === activeTab);

  return (
    <div className="admin-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Agenda Management</h1>
          <p className="page-subtitle">Schedule, modify, and publish event sessions.</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary" onClick={() => setShowModal(true)}><Plus size={16} /> Add Session</button>
        </div>
      </header>

      <div className="agenda-tabs">
        {['All', 'Keynote', 'Panel', 'Presentation'].map(tab => (
          <button 
            key={tab} 
            className={`agenda-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="agenda-grid">
        {filtered.map(s => (
          <div className="card agenda-card" key={s.id}>
            <div className="agenda-card-header">
              <span className="ticket-badge">{s.session_category}</span>
              <div className="agenda-actions" style={{display:'flex', gap:'8px'}}>
                <button className="btn-icon"><Edit2 size={14}/></button>
                <button className="btn-icon" style={{color:'#ef4444'}}><Trash2 size={14}/></button>
              </div>
            </div>
            <h3 className="agenda-title">{s.session_name}</h3>
            
            <div className="agenda-meta-grid">
              <div className="agenda-meta-item">
                <CalendarIcon size={14} className="text-orange" />
                <span>{s.session_date}</span>
              </div>
              <div className="agenda-meta-item">
                <Clock size={14} className="text-orange" />
                <span>{s.session_time}</span>
              </div>
              <div className="agenda-meta-item" style={{gridColumn: 'span 2'}}>
                <MapPin size={14} className="text-orange" />
                <span>{s.speaker}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>New Session</h2>
              <button className="btn-icon" onClick={() => setShowModal(false)}><X size={20}/></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Session Title</label>
                <input className="modal-input" placeholder="e.g. Future of Urban Planning" />
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label>Category</label>
                  <select className="modal-input">
                    <option>Keynote</option>
                    <option>Panel</option>
                    <option>Presentation</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" className="modal-input" />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={() => setShowModal(false)}><Check size={16}/> Create</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Agenda;
