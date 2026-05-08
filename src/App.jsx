import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import WelcomePage from './pages/WelcomePage';
import Dashboard from './pages/Dashboard';
import HabitsPage from './pages/HabitsPage';
import BlockingPage from './pages/BlockingPage';
import ReadPage from './pages/ReadPage';
import AnalyticsPage from './pages/AnalyticsPage';

export default function App() {
  useEffect(() => {
    // Check if extension is installed
    window.addEventListener('message', (event) => {
      if (event.source !== window) return;
      if (event.data.type && event.data.type === 'RHYTHM_EXTENSION_DETECTED') {
        // Extension detected
        console.log('Rhythm extension detected');
      }
    });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Welcome page - no sidebar */}
        <Route path="/welcome" element={<WelcomePage />} />

        {/* All other routes with sidebar */}
        <Route
          path="/*"
          element={
            <div className="flex h-screen bg-deep-white">
              <Sidebar />
              <main className="flex-1 overflow-auto md:ml-sidebar">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/habits" element={<HabitsPage />} />
                  <Route path="/blocking" element={<BlockingPage />} />
                  <Route path="/read" element={<ReadPage />} />
                  <Route path="/analytics" element={<AnalyticsPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
