import React, { useState, useEffect } from 'react';

const DashboardPage = () => {
    const [stats, setStats] = useState({
        activeCameras: 12,
        totalAlertsToday: 45,
        targetMatches: 3,
        systemStatus: 'Optimal'
    });

    const recentAlerts = [
        { id: 1, type: 'Face Match', camera: 'Main Entrance', time: '2 mins ago', severity: 'high' },
        { id: 2, type: 'Motion Detected', camera: 'Parking Lot', time: '15 mins ago', severity: 'medium' },
        { id: 3, type: 'Unauthorized Access', camera: 'Server Room', time: '1 hour ago', severity: 'high' },
    ];

    return (
        <div className="space-y-8">
            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white">System Dashboard</h1>
                    <p className="text-dark-muted mt-1">Real-time overview of your surveillance network.</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-dark-muted">Last updated</p>
                    <p className="text-white font-medium">Just now</p>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Active Cameras', value: stats.activeCameras, color: 'text-primary-400', icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' },
                    { label: 'Alerts Today', value: stats.totalAlertsToday, color: 'text-accent-rose', icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9' },
                    { label: 'Target Matches', value: stats.targetMatches, color: 'text-accent-teal', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
                    { label: 'System Status', value: stats.systemStatus, color: 'text-green-400', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
                ].map((stat, i) => (
                    <div key={i} className="glass-panel p-6 rounded-2xl flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-dark-muted font-medium">{stat.label}</p>
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Activity Graph Placeholder */}
                <div className="lg:col-span-2 glass-panel p-6 rounded-2xl h-[400px] flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-white">Alert Activity</h2>
                        <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm text-dark-text outline-none">
                            <option>Last 24 Hours</option>
                            <option>Last 7 Days</option>
                        </select>
                    </div>
                    <div className="flex-1 flex items-end gap-2 px-2">
                        {[40, 65, 30, 85, 45, 70, 55, 90, 60, 75, 50, 80].map((h, i) => (
                            <div key={i} className="flex-1 bg-primary-500/20 rounded-t-lg transition-all duration-500 hover:bg-primary-500/40 relative group" style={{ height: `${h}%` }}>
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                    {h}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-dark-muted px-2">
                        <span>00:00</span>
                        <span>06:00</span>
                        <span>12:00</span>
                        <span>18:00</span>
                        <span>23:59</span>
                    </div>
                </div>

                {/* Recent Alerts */}
                <div className="glass-panel p-6 rounded-2xl flex flex-col">
                    <h2 className="text-xl font-bold text-white mb-6">Recent Alerts</h2>
                    <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2">
                        {recentAlerts.map(alert => (
                            <div key={alert.id} className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group border border-transparent hover:border-white/10">
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${alert.severity === 'high' ? 'bg-accent-rose/20 text-accent-rose' : 'bg-accent-teal/20 text-accent-teal'
                                        }`}>
                                        {alert.severity}
                                    </span>
                                    <span className="text-xs text-dark-muted">{alert.time}</span>
                                </div>
                                <h3 className="text-sm font-semibold text-white group-hover:text-primary-400 transition-colors">{alert.type}</h3>
                                <p className="text-xs text-dark-muted">{alert.camera}</p>
                            </div>
                        ))}
                    </div>
                    <button className="mt-6 w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium transition-colors border border-white/5">
                        View All Alerts
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
