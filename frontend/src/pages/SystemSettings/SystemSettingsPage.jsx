import React, { useState } from 'react';

const SystemSettingsPage = () => {
    const [settings, setSettings] = useState({
        notifications: true,
        aiThreshold: 75,
        retentionDays: 30,
        emailAlerts: true,
        darkMode: true
    });

    const handleToggle = (key) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <header>
                <h1 className="text-3xl font-bold text-white">System Settings</h1>
                <p className="text-dark-muted mt-1">Configure global parameters and security protocols.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* General Settings */}
                <div className="glass-panel p-8 rounded-2xl space-y-6">
                    <h2 className="text-xl font-bold text-white mb-4">Core Preferences</h2>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-white">Desktop Notifications</p>
                            <p className="text-xs text-dark-muted">Show real-time alerts on system desktop.</p>
                        </div>
                        <button
                            onClick={() => handleToggle('notifications')}
                            className={`w-12 h-6 rounded-full transition-all relative ${settings.notifications ? 'bg-primary-500' : 'bg-white/10'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.notifications ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>

                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-bold text-white">Email Integration</p>
                            <p className="text-xs text-dark-muted">Send security summaries via email.</p>
                        </div>
                        <button
                            onClick={() => handleToggle('emailAlerts')}
                            className={`w-12 h-6 rounded-full transition-all relative ${settings.emailAlerts ? 'bg-primary-500' : 'bg-white/10'}`}
                        >
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.emailAlerts ? 'left-7' : 'left-1'}`} />
                        </button>
                    </div>

                    <div className="pt-4">
                        <label className="block text-sm font-bold text-white mb-4">AI Recognition Threshold ({settings.aiThreshold}%)</label>
                        <input
                            type="range"
                            min="50"
                            max="99"
                            value={settings.aiThreshold}
                            onChange={(e) => setSettings(prev => ({ ...prev, aiThreshold: e.target.value }))}
                            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary-500"
                        />
                        <div className="flex justify-between mt-2 text-[10px] text-dark-muted font-bold uppercase">
                            <span>Balanced</span>
                            <span>Strict</span>
                        </div>
                    </div>
                </div>

                {/* Data Management */}
                <div className="glass-panel p-8 rounded-2xl space-y-6">
                    <h2 className="text-xl font-bold text-white mb-4">Storage & Privacy</h2>

                    <div>
                        <label className="block text-sm font-bold text-white mb-2">Video Retention Period</label>
                        <select
                            value={settings.retentionDays}
                            onChange={(e) => setSettings(prev => ({ ...prev, retentionDays: e.target.value }))}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary-500 transition-colors"
                        >
                            <option value="7">7 Days</option>
                            <option value="30">30 Days</option>
                            <option value="90">90 Days</option>
                            <option value="365">1 Year</option>
                        </select>
                        <p className="text-[10px] text-dark-muted mt-2 font-medium italic">* Footage older than this will be permanently purged.</p>
                    </div>

                    <div className="pt-4 space-y-4">
                        <button className="w-full py-3 bg-accent-rose/10 hover:bg-accent-rose/20 text-accent-rose rounded-xl text-sm font-bold border border-accent-rose/20 transition-all">
                            Purge All Cached AI Models
                        </button>
                        <button className="w-full py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-bold border border-white/10 transition-all">
                            Export System Audit Log
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4 pt-4 border-t border-white/5">
                <button className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold transition-all">Reset Defaults</button>
                <button className="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-bold transition-all shadow-glow">Save Synchronization</button>
            </div>
        </div>
    );
};

export default SystemSettingsPage;
