import React from 'react';
import { ShieldAlert, CheckCircle, Info, Trash2, CheckCircle2 } from 'lucide-react';
import './Notifications.css';

const Notifications = () => {
  const notifications = [
    { id: 1, title: 'Server Maintenance', message: 'Scheduled maintenance complete for the main website node.', type: 'info', created_at: '2026-05-16 10:00 AM', is_read: false },
    { id: 2, title: 'Critical Alert', message: 'Unusual registration volume detected from IP range 192.x.x.x', type: 'alert', created_at: '2026-05-16 09:45 AM', is_read: false },
    { id: 3, title: 'Sync Successful', message: 'Mobile app database synchronized with production branch.', type: 'success', created_at: '2026-05-15 05:00 PM', is_read: true },
  ];

  return (
    <div className="admin-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Notification Center</h1>
          <p className="page-subtitle">Platform alerts, system updates, and activity logs.</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary"><CheckCircle size={16} /> Mark All as Read</button>
        </div>
      </header>

      <div className="notifications-list">
        {notifications.map(notif => (
          <div className={`notification-item ${notif.is_read ? 'read' : 'unread'}`} key={notif.id}>
            <div className={`notif-icon notif-${notif.type}`}>
              {notif.type === 'alert' ? <ShieldAlert size={20}/> : notif.type === 'success' ? <CheckCircle size={20}/> : <Info size={20}/>}
            </div>
            <div className="notif-content">
              <h3 className="notif-title">{notif.title}</h3>
              <p className="notif-message">{notif.message}</p>
              <span className="notif-time">{notif.created_at}</span>
            </div>
            <div className="notif-actions" style={{display:'flex', gap:'8px'}}>
              {!notif.is_read && <button className="btn-icon"><CheckCircle2 size={16} color="#10b981"/></button>}
              <button className="btn-icon" style={{color:'#ef4444'}}><Trash2 size={16}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
