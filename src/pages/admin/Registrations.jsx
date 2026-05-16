import React, { useState } from 'react';
import { Download, Search, UserCheck, User, UserX, Building, Mail, Plus, Trash2, Edit2, X } from 'lucide-react';
import './Registrations.css';

const Registrations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock Data
  const visitors = [
    { id: 1, visitor_name: 'Karim Hassan', visitor_email: 'k.hassan@email.com', company: 'Cairo Build Co.', ticket_type: 'VIP Access', status: 'Confirmed', created_at: '2026-05-16' },
    { id: 2, visitor_name: 'Sarah Miller', visitor_email: 'sarah.m@globalinfra.com', company: 'Global Infra Tech', ticket_type: 'General Admission', status: 'Pending', created_at: '2026-05-15' },
    { id: 3, visitor_name: 'Ahmed Mansour', visitor_email: 'a.mansour@egov.eg', company: 'Ministry of Housing', ticket_type: 'Government', status: 'Confirmed', created_at: '2026-05-14' },
    { id: 4, visitor_name: 'Elena Rossi', visitor_email: 'e.rossi@italbuild.it', company: 'ItalBuild S.p.A', ticket_type: 'VIP Access', status: 'Cancelled', created_at: '2026-05-13' },
  ];

  const filtered = visitors.filter(v =>
    v.visitor_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.visitor_email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusClass = (status) => {
    switch(status) {
      case 'Confirmed': return 'status-confirmed';
      case 'Pending': return 'status-pending';
      case 'Cancelled': return 'status-cancelled';
      default: return '';
    }
  };

  const getInitials = (name) => name.split(' ').map(w => w[0]).join('').toUpperCase();

  return (
    <div className="admin-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Visitor Registrations</h1>
          <p className="page-subtitle">Live data — {visitors.length} total registrations.</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary"><Download size={16} /> Export CSV</button>
          <button className="btn-primary"><Plus size={16}/> New Registration</button>
        </div>
      </header>

      <div className="summary-cards">
        <div className="summary-card border-green">
          <div className="summary-icon bg-green"><UserCheck size={20} /></div>
          <div className="summary-info">
            <span className="summary-label">Confirmed</span>
            <span className="summary-value">1,142</span>
          </div>
        </div>
        <div className="summary-card border-orange">
          <div className="summary-icon bg-orange"><User size={20} /></div>
          <div className="summary-info">
            <span className="summary-label">Pending</span>
            <span className="summary-value">284</span>
          </div>
        </div>
        <div className="summary-card border-red">
          <div className="summary-icon bg-red"><UserX size={20} /></div>
          <div className="summary-info">
            <span className="summary-label">Cancelled</span>
            <span className="summary-value">42</span>
          </div>
        </div>
        <div className="summary-card border-blue">
          <div className="summary-icon bg-blue"><Building size={20} /></div>
          <div className="summary-info">
            <span className="summary-label">VIP</span>
            <span className="summary-value">156</span>
          </div>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-toolbar">
          <div className="search-box">
            <Search size={16} />
            <input type="text" placeholder="Search by name or email..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
        </div>

        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ATTENDEE</th>
                <th>COMPANY</th>
                <th>TICKET TYPE</th>
                <th>REGISTERED</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id}>
                  <td>
                    <div className="attendee-info">
                      <div className="attendee-avatar">{getInitials(v.visitor_name)}</div>
                      <div>
                        <div className="attendee-name">{v.visitor_name}</div>
                        <div className="attendee-email"><Mail size={12}/> {v.visitor_email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{v.company}</td>
                  <td><span className="ticket-badge">{v.ticket_type}</span></td>
                  <td>{v.created_at}</td>
                  <td><span className={`status-pill ${getStatusClass(v.status)}`}>{v.status}</span></td>
                  <td>
                    <div style={{display:'flex', gap:'8px'}}>
                      <button className="btn-icon"><Edit2 size={14}/></button>
                      <button className="btn-icon" style={{color:'#ef4444'}}><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Registrations;
