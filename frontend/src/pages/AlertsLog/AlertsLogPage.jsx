import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import authService from '../../services/auth.service';
import alertService from '../../services/alert.service';

const AlertsLogPage = () => {
    const [alerts, setAlerts] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!authService.getCurrentUser()) {
            navigate('/login');
            return;
        }

        const fetchAlerts = async () => {
            setLoading(true);
            try {
                const params = filter !== 'all' ? { severity: filter } : {};
                const data = await alertService.getAlerts(params);
                setAlerts(data);
            } catch (error) {
                console.error("Failed to fetch alerts", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAlerts();
    }, [navigate, filter]);

    return (
        <div className="flex h-screen bg-dark-bg text-gray-100 font-sans overflow-hidden">
            <Sidebar />

            <main className="flex-1 p-8 overflow-y-auto h-full custom-scrollbar">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white font-display">Alerts History</h2>
                        <p className="text-gray-400 mt-1">Review and manage system-wide security alerts</p>
                    </div>
                    <div className="flex gap-2">
                        {['all', 'high', 'medium', 'low'].map(s => (
                            <button
                                key={s}
                                onClick={() => setFilter(s)}
                                className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border ${filter === s
                                        ? 'bg-primary-500 border-primary-400 text-white shadow-lg shadow-primary-500/20'
                                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </header>

                <div className="glass-panel rounded-2xl border border-white/10 overflow-hidden">
                    <div className="overflow-x-auto text-left">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-white/5 border-b border-white/10 text-gray-400 text-xs uppercase tracking-widest font-bold">
                                    <th className="px-6 py-4">Alert Type</th>
                                    <th className="px-6 py-4">Detected By</th>
                                    <th className="px-6 py-4">Timestamp</th>
                                    <th className="px-6 py-4">Severity</th>
                                    <th className="px-6 py-4">Description</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {loading ? (
                                    <tr><td colSpan="6" className="p-12 text-center text-gray-500">Loading alerts database...</td></tr>
                                ) : alerts.length === 0 ? (
                                    <tr><td colSpan="6" className="p-12 text-center text-gray-500">No alerts found matching current filter.</td></tr>
                                ) : alerts.map(alert => (
                                    <tr key={alert.id} className="hover:bg-primary-500/5 transition-colors group border-white/5">
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-bold text-white group-hover:text-primary-400 transition-colors uppercase">{alert.type}</div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-400">{alert.camera_name || 'System'}</td>
                                        <td className="px-6 py-4 text-sm text-gray-500 font-mono">
                                            {new Date(alert.timestamp).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold tracking-widest border ${alert.severity === 'high' ? 'bg-red-500/10 border-red-500/20 text-red-500' :
                                                    alert.severity === 'medium' ? 'bg-orange-500/10 border-orange-500/20 text-orange-500' :
                                                        'bg-green-500/10 border-green-500/20 text-green-500'
                                                }`}>
                                                {alert.severity}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-400 italic max-w-xs truncate">
                                            {alert.description || 'Activity detected by vision sensor.'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-primary-400 hover:text-primary-300 text-xs font-bold uppercase tracking-tighter">Review Event</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AlertsLogPage;
