import React, { useState } from 'react';

const AlertsLogPage = () => {
    const [filter, setFilter] = useState('all');

    const alerts = [
        { id: 1, type: 'Face Match', camera: 'Main Entrance', time: '2025-12-29 18:30:12', severity: 'high', description: 'Matched with target: ID-7742 (John Doe)' },
        { id: 2, type: 'Motion Detected', camera: 'Parking Lot', time: '2025-12-29 18:15:45', severity: 'medium', description: 'Significant motion in restricted zone after hours.' },
        { id: 3, type: 'Unauthorized Access', camera: 'Server Room', time: '2025-12-29 17:45:22', severity: 'high', description: 'Invalid keycard attempt at secure portal.' },
        { id: 4, type: 'Crowd Gathering', camera: 'Lobby', time: '2025-12-29 17:10:05', severity: 'low', description: 'Unusual density of persons detected in main lobby.' },
    ];

    const filteredAlerts = filter === 'all' ? alerts : alerts.filter(a => a.severity === filter);

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Alerts Archive</h1>
                    <p className="text-dark-muted mt-1">Detailed history of all system-generated security alerts.</p>
                </div>

                <div className="flex gap-2">
                    {['all', 'high', 'medium', 'low'].map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${filter === f
                                    ? 'bg-primary-500 border-primary-500 text-white shadow-glow'
                                    : 'bg-white/5 border-white/10 text-dark-muted hover:bg-white/10'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </header>

            <div className="glass-panel rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider">Alert Type</th>
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider">Camera/Location</th>
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider">Timestamp</th>
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {filteredAlerts.map((alert) => (
                            <tr key={alert.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-5">
                                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${alert.severity === 'high' ? 'bg-accent-rose/20 text-accent-rose' :
                                            alert.severity === 'medium' ? 'bg-accent-teal/20 text-accent-teal' :
                                                'bg-white/10 text-dark-muted'
                                        }`}>
                                        {alert.severity}
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <p className="text-sm font-bold text-white mb-1">{alert.type}</p>
                                    <p className="text-xs text-dark-muted line-clamp-1">{alert.description}</p>
                                </td>
                                <td className="px-6 py-5">
                                    <p className="text-sm text-white font-medium">{alert.camera}</p>
                                </td>
                                <td className="px-6 py-5">
                                    <p className="text-xs text-dark-muted">{alert.time}</p>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <button className="text-primary-400 hover:text-primary-300 text-xs font-bold uppercase tracking-widest transition-colors mr-4">Preview</button>
                                    <button className="text-dark-muted hover:text-white transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                        </svg>
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AlertsLogPage;
