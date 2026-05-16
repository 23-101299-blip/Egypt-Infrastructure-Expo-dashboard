import React from 'react';
import { Search, MoreVertical, Paperclip, Image as ImageIcon, Send } from 'lucide-react';
import './Communications.css';

const Communications = () => {
  return (
    <div className="admin-page communications-page">
      <header className="page-header">
        <div>
          <h1 className="page-title" style={{fontSize: '2rem', textTransform: 'none'}}>Communications</h1>
          <p className="page-subtitle">Direct messaging and support inbox.</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary">New Message</button>
        </div>
      </header>

      <div className="chat-layout">
        <div className="chat-sidebar card">
          <div className="chat-search">
            <Search size={16} />
            <input type="text" placeholder="Search messages..." />
          </div>
          
          <div className="inbox-list">
            <div className="inbox-item active">
              <div className="inbox-item-header">
                <span className="inbox-name">Support Team</span>
                <span className="inbox-time">10:45 AM</span>
              </div>
              <div className="inbox-preview">
                System updates will deploy at midnight.
                <span className="unread-badge">2</span>
              </div>
            </div>

            <div className="inbox-item">
              <div className="inbox-item-header">
                <span className="inbox-name">Orascom Contact</span>
                <span className="inbox-time">Yesterday</span>
              </div>
              <div className="inbox-preview">
                Can we expand our booth size?
              </div>
            </div>

            <div className="inbox-item">
              <div className="inbox-item-header">
                <span className="inbox-name">Billing</span>
                <span className="inbox-time">Mon</span>
              </div>
              <div className="inbox-preview">
                Invoice #40292 generated.
              </div>
            </div>

            <div className="inbox-item">
              <div className="inbox-item-header">
                <span className="inbox-name">Exhibitor Portal</span>
                <span className="inbox-time">Oct 1</span>
              </div>
              <div className="inbox-preview">
                New registration from Siemens Energy
              </div>
            </div>
          </div>
        </div>

        <div className="chat-area card">
          <div className="chat-header">
            <div className="chat-user-info">
              <div className="avatar-lg bg-dark">ST</div>
              <div>
                <h3 className="chat-user-name">Support Team</h3>
                <div className="chat-status"><span className="status-dot green"></span> Online</div>
              </div>
            </div>
            <button className="btn-icon"><MoreVertical size={20}/></button>
          </div>

          <div className="chat-messages">
            <div className="message-row received">
              <div className="avatar-sm bg-dark">ST</div>
              <div className="message-bubble">
                <p>The platform updates will deploy at midnight UTC. Please notify exhibitors.</p>
                <span className="message-time">10:45 AM</span>
              </div>
            </div>

            <div className="message-row sent">
              <div className="message-bubble">
                <p>Understood. I will push an announcement to the Notification Center now.</p>
                <span className="message-time">10:48 AM</span>
              </div>
              <div className="avatar-sm bg-orange">ME</div>
            </div>
          </div>

          <div className="chat-input-area">
            <button className="btn-icon"><Paperclip size={20} /></button>
            <button className="btn-icon"><ImageIcon size={20} /></button>
            <div className="input-wrapper">
              <input type="text" placeholder="Type your message..." />
            </div>
            <button className="btn-send"><Send size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Communications;
