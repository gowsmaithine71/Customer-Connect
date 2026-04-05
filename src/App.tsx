import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './components/layout/DashboardLayout';
import Overview from './pages/dashboard/Overview';
import Tickets from './pages/dashboard/Tickets';
import Analytics from './pages/dashboard/Analytics';
import SLARisk from './pages/dashboard/SLARisk';
import Predictions from './pages/dashboard/Predictions';
import Settings from './pages/dashboard/Settings';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="tickets" element={<Tickets />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="sla-risk" element={<SLARisk />} />
          <Route path="predictions" element={<Predictions />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
