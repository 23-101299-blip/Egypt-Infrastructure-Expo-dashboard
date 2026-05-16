import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutGrid, Users, BarChart2, 
  Calendar, Ticket, MessageSquare, 
  Bell, Settings 
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const navItems = [
    { path: '/admin', icon: <LayoutGrid size={20} />, label: 'Dashboard' },
    { path: '/admin/registrations', icon: <Users size={20} />, label: 'Registrations' },
    { path: '/admin/analytics', icon: <BarChart2 size={20} />, label: 'Analytics' },
    { path: '/admin/agenda', icon: <Calendar size={20} />, label: 'Agenda' },
    { path: '/admin/tickets', icon: <Ticket size={20} />, label: 'Tickets' },
    { path: '/admin/communications', icon: <MessageSquare size={20} />, label: 'Communications' },
    { path: '/admin/notifications', icon: <Bell size={20} />, label: 'Notifications' },
    { path: '/admin/settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <aside className="admin-sidebar">
      <nav className="sidebar-nav">
        {navItems.map((item, index) => (
          <NavLink 
            key={index} 
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={item.label}
          >
            {item.icon}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
