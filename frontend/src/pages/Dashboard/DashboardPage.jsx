import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import authService from '../../services/auth.service';
import cameraService from '../../services/camera.service';
import alertService from '../../services/alert.service';

const DashboardPage = () => {
    const [stats, setStats] = useState({
        activeCameras: 0,
        alertsToday: 0,
        storageUsed: '842 GB',
        systemLoad: '42%'
    });

    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!authService.getCurrentUser()) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                const camerasData = await cameraService.getCameras();
                const alertsData = await alertService.getAlerts();

                setStats(prev => ({
                    ...prev,
                    activeCameras: camerasData.filter(c => c.status === 'online').length,
                    alertsToday: alertsData.length
                }));
                setAlerts(alertsData.slice(0, 5));
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    return (
        <div className="flex h-screen bg-dark-bg text-gray-100 font-sans overflow-hidden">
            <Sidebar />

            <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white font-display">Dashboard Overview</h2>
                        <p className="text-gray-400 mt-1">Real-time system status and analytics</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2 text-xs text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            System Live
                        </span>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-primary-500/30 transition-all group">
                        <div className="text-gray-400 text-sm mb-2 group-hover:text-primary-400 transition-colors">Active Cameras</div>
                        <div className="text-3xl font-bold text-white">{stats.activeCameras}</div>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-accent-purple/30 transition-all group">
                        <div className="text-gray-400 text-sm mb-2 group-hover:text-accent-purple transition-colors">Alerts Today</div>
                        <div className="text-3xl font-bold text-white">{stats.alertsToday}</div>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-accent-teal/30 transition-all group">
                        <div className="text-gray-400 text-sm mb-2 group-hover:text-accent-teal transition-colors">Storage Used</div>
                        <div className="text-3xl font-bold text-white">{stats.storageUsed}</div>
                    </div>
                    <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-primary-500/30 transition-all group">
                        <div className="text-gray-400 text-sm mb-2 group-hover:text-primary-400 transition-colors">System Load</div>
                        <div className="text-3xl font-bold text-white">{stats.systemLoad}</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Alerts Table */}
                    <div className="lg:col-span-2 glass-panel rounded-2xl border border-white/10 overflow-hidden">
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <h3 className="font-bold text-white">Recent Alerts</h3>
                            <button className="text-primary-400 text-sm hover:underline">View All</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider font-bold">
                                    <tr>
                                        <th className="px-6 py-4 font-primary">Type</th>
                                        <th className="px-6 py-4 font-primary">Camera</th>
                                        <th className="px-6 py-4 font-primary">Time</th>
                                        <th className="px-6 py-4 font-primary">Severity</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {loading ? (
                                        <tr><td colSpan="4" className="p-6 text-center text-gray-500">Loading...</td></tr>
                                    ) : alerts.length === 0 ? (
                                        <tr><td colSpan="4" className="p-6 text-center text-gray-500">No recent alerts</td></tr>
                                    ) : alerts.map(alert => (
                                        <tr key={alert.id} className="hover:bg-white/5 transition-colors cursor-pointer group">
                                            <td className="px-6 py-4 text-sm text-white font-medium group-hover:text-primary-400">{alert.type}</td>
                                            <td className="px-6 py-4 text-sm text-gray-400">{alert.camera_name || 'System'}</td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{new Date(alert.timestamp).toLocaleTimeString()}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${alert.severity === 'high' ? 'bg-red-500/10 text-red-500' :
                                                        alert.severity === 'medium' ? 'bg-orange-500/10 text-orange-500' :
                                                            'bg-green-500/10 text-green-500'
                                                    }`}>
                                                    {alert.severity}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Quick Settings / Status Panel */}
                    <div className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col gap-6">
                        <h3 className="font-bold text-white">System Health</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-400">Database</span>
                                <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-400">AI Processing</span>
                                <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-400">Redis Cache</span>
                                <span className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                            </div>
                        </div>
                        <div className="mt-auto border-t border-white/10 pt-6">
                            <button className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-primary-600/30">
                                Run Diagnostics
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardPage;
