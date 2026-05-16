import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Exhibitors from './pages/Exhibitors.jsx';
import Agenda from './pages/Agenda.jsx';
import Register from './pages/Register.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import NotFound from './pages/NotFound.jsx';

import Dashboard from './pages/admin/Dashboard.jsx';
import Registrations from './pages/admin/Registrations.jsx';
import Analytics from './pages/admin/Analytics.jsx';
import AgendaAdmin from './pages/admin/Agenda.jsx';
import Tickets from './pages/admin/Tickets.jsx';
import Communications from './pages/admin/Communications.jsx';
import Notifications from './pages/admin/Notifications.jsx';
import Settings from './pages/admin/Settings.jsx';
import Admin403 from './pages/admin/Admin403.jsx';
import Admin404 from './pages/admin/Admin404.jsx';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/admin" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/exhibitors" element={<Exhibitors />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/register" element={<Register />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="registrations" element={<Registrations />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="agenda" element={<AgendaAdmin />} />
        <Route path="tickets" element={<Tickets />} />
        <Route path="communications" element={<Communications />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Standalone full-screen error pages — no sidebar */}
      <Route path="/admin/403" element={<Admin403 />} />
      <Route path="/admin/*" element={<Admin404 />} />
    </Routes>
  );
};

export default AppRoutes;
