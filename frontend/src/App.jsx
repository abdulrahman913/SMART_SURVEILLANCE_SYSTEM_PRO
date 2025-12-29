import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { requestForToken, onMessageListener } from './firebase';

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

function App() {
    useEffect(() => {
        requestForToken();
        onMessageListener()
            .then((payload) => {
                console.log('Notification in foreground:', payload);
                // Here you could show a toast notification
            })
            .catch((err) => console.log('Firebase error:', err));
    }, []);

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password/:uid/:token" element={<ResetPasswordPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/cameras" element={<CameraManagementPage />} />
                <Route path="/live" element={<LiveMonitoringPage />} />
                <Route path="/alerts" element={<AlertsLogPage />} />
                <Route path="/users" element={<UserManagementPage />} />
                <Route path="/wanted" element={<WantedPersonsPage />} />
                <Route path="/settings" element={<SystemSettingsPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </Router>
    );
}

export default App;
