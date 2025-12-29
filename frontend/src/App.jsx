import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { requestForToken, onMessageListener } from './firebase';

import MainLayout from './components/layout/MainLayout';
import LoginPage from './pages/Login/LoginPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ForgotPasswordPage from './pages/PasswordReset/ForgotPasswordPage';
import ResetPasswordPage from './pages/PasswordReset/ResetPasswordPage';

import CameraManagementPage from './pages/CameraManagement/CameraManagementPage';
import LiveMonitoringPage from './pages/LiveMonitoring/LiveMonitoringPage';
import AlertsLogPage from './pages/AlertsLog/AlertsLogPage';

import UserManagementPage from './pages/UserManagement/UserManagementPage';
import WantedPersonsPage from './pages/WantedPersons/WantedPersonsPage';
import SystemSettingsPage from './pages/SystemSettings/SystemSettingsPage';
import ReportsPage from './pages/Reports/ReportsPage';

// Simple ProtectedRoute component
const ProtectedRoute = ({ children }) => {
    const isAuthenticated = !!localStorage.getItem('token'); // Simplistic check
    return isAuthenticated ? <MainLayout>{children}</MainLayout> : <Navigate to="/login" />;
};

function App() {
    useEffect(() => {
        requestForToken();
        onMessageListener()
            .then((payload) => {
                console.log('Notification in foreground:', payload);
            })
            .catch((err) => console.log('Firebase error:', err));
    }, []);

    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password/:uid/:token" element={<ResetPasswordPage />} />

                {/* Protected Routes */}
                <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
                <Route path="/cameras" element={<ProtectedRoute><CameraManagementPage /></ProtectedRoute>} />
                <Route path="/live" element={<ProtectedRoute><LiveMonitoringPage /></ProtectedRoute>} />
                <Route path="/alerts" element={<ProtectedRoute><AlertsLogPage /></ProtectedRoute>} />
                <Route path="/users" element={<ProtectedRoute><UserManagementPage /></ProtectedRoute>} />
                <Route path="/wanted" element={<ProtectedRoute><WantedPersonsPage /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><SystemSettingsPage /></ProtectedRoute>} />
                <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />

                {/* Redirects */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
