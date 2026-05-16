import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import Preloader from '../components/Preloader.jsx';
import PopupAd from '../components/PopupAd.jsx';

const MainLayout = () => {
  return (
    <>
      <Preloader />
      <PopupAd />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;
