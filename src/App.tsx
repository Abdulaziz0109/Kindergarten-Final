/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Children from './pages/Children';
import Clubs from './pages/Clubs';
import Attendance from './pages/Attendance';
import Payments from './pages/Payments';
import AIAnalytics from './pages/AIAnalytics';
import Reports from './pages/Reports';
import MapView from './pages/Map';
import Settings from './pages/Settings';
import Login from './pages/Login';
import { AuthProvider, useAuth } from './AuthContext';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route 
            path="/*" 
            element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/children" element={<Children />} />
                    <Route path="/clubs" element={<Clubs />} />
                    <Route path="/attendance" element={<Attendance />} />
                    <Route path="/payments" element={<Payments />} />
                    <Route path="/ai-analytics" element={<AIAnalytics />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/map" element={<MapView />} />
                    <Route path="/settings" element={<Settings />} />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
