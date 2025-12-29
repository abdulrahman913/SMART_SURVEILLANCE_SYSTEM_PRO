import React, { useState } from 'react';
import Sidebar from '../../components/Sidebar';

const SystemSettingsPage = () => {
    const [settings, setSettings] = useState({
        pushNotifications: true,
        emailAlerts: false,
        retentionDays: 30,
        aiConfidence: 0.75
    });

    return (
        <div className="flex bg-dark-bg text-gray-100 font-sans h-screen overflow-hidden">
            <Sidebar />

            <main className="flex-1 p-8 overflow-y-auto h-full custom-scrollbar">
                <header className="mb-8">
                    <h2 className="text-2xl font-bold text-white font-display text-gradient">System Settings</h2>
                    <p className="text-gray-400 mt-1">Configure global application parameters and external integrations</p>
                </header>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 max-w-6xl">
                    <section className="space-y-8">
                        <div className="glass-panel p-6 rounded-2xl border border-white/10">
                            <h3 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-primary-500 rounded-full"></span>
                                Application Settings
                            </h3>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center p-3 hover:bg-white/5 rounded-xl transition-colors">
                                    <div>
                                        <div className="text-sm font-medium">Real-time Push Notifications</div>
                                        <div className="text-xs text-gray-500">Alert staff immediately via browser notifications</div>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" checked={settings.pushNotifications} onChange={() => setSettings({ ...settings, pushNotifications: !settings.pushNotifications })} />
                                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                                    </label>
                                </div>
                                <div className="flex justify-between items-center p-3 hover:bg-white/5 rounded-xl transition-colors">
                                    <div>
                                        <div className="text-sm font-medium">Critical Email Alerts</div>
                                        <div className="text-xs text-gray-500">Send logs to administrator email</div>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" checked={settings.emailAlerts} onChange={() => setSettings({ ...settings, emailAlerts: !settings.emailAlerts })} />
                                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                                    </label>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">AI Detection Confidence Threshold</label>
                                    <input type="range" min="0" max="1" step="0.05" value={settings.aiConfidence} onChange={(e) => setSettings({ ...settings, aiConfidence: parseFloat(e.target.value) })} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary-500" />
                                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                                        <span>Lenient</span>
                                        <span className="font-bold text-primary-400">Current: {settings.aiConfidence * 100}%</span>
                                        <span>Strict</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="space-y-8">
                        <div className="glass-panel p-6 rounded-2xl border border-white/10">
                            <h3 className="text-lg font-medium text-white mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-accent-teal rounded-full"></span>
                                API & Cloud Integrations
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1 font-bold uppercase">Firebase Project ID</label>
                                    <input type="text" placeholder="smart-surveillance-xxx" className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-sm focus:border-primary-500 transition-colors" />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-400 mb-1 font-bold uppercase">Cloud Storage Path (S3/GCS)</label>
                                    <input type="text" placeholder="gs://surveillance-archive-01" className="w-full bg-dark-bg/50 border border-white/10 rounded-xl p-3 text-sm focus:border-primary-500 transition-colors" />
                                </div>
                                <button className="w-full bg-primary-600 hover:bg-primary-700 py-3 rounded-xl text-sm font-bold shadow-lg shadow-primary-600/20 transition-all mt-4">
                                    Update Configuration
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default SystemSettingsPage;
