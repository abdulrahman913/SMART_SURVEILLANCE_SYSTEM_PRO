import React from 'react';
import Sidebar from '../../components/Sidebar';

const ReportsPage = () => {
    return (
        <div className="flex bg-dark-bg text-gray-100 font-sans h-screen overflow-hidden">
            <Sidebar />

            <main className="flex-1 p-8 overflow-y-auto h-full custom-scrollbar">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-white font-display">System Analytics</h2>
                        <p className="text-gray-400 mt-1">Detailed activity reports and detection trends</p>
                    </div>
                    <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-sm transition-colors">
                        Export PDF
                    </button>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Activity Chart */}
                    <div className="glass-panel p-6 rounded-2xl border border-white/10 h-96 flex flex-col">
                        <h3 className="text-sm font-medium text-gray-400 mb-8 uppercase tracking-widest">Alerts Frequency (Last 7 Days)</h3>
                        <div className="flex-1 flex items-end gap-3 pb-4">
                            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                                <div key={i} className="flex-1 bg-primary-500/10 rounded-t-lg relative group">
                                    <div className="absolute inset-0 bg-primary-600 scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 rounded-t-lg shadow-[0_-4px_12px_rgba(59,130,246,0.3)]" style={{ height: `${h}%` }}></div>
                                    <div className="bg-primary-500/20 rounded-t-lg h-full" style={{ height: `${h}%` }}></div>
                                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-gray-500">Day {i + 1}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Distribution Chart */}
                    <div className="glass-panel p-6 rounded-2xl border border-white/10 h-96 flex flex-col">
                        <h3 className="text-sm font-medium text-gray-400 mb-8 uppercase tracking-widest">Detection Distribution</h3>
                        <div className="flex-1 space-y-8 py-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span className="text-white font-medium">Person Identified</span>
                                    <span className="text-primary-400">1,242 detections (65%)</span>
                                </div>
                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                                    <div className="bg-primary-500 h-full w-[65%] shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span className="text-white font-medium">Authorized Vehicles</span>
                                    <span className="text-accent-teal">482 detections (25%)</span>
                                </div>
                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                                    <div className="bg-accent-teal h-full w-[25%] shadow-[0_0_8px_rgba(20,184,166,0.5)]"></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs">
                                    <span className="text-white font-medium">Unknown Assets</span>
                                    <span className="text-accent-purple">192 detections (10%)</span>
                                </div>
                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                                    <div className="bg-accent-purple h-full w-[10%] shadow-[0_0_8px_rgba(168,85,247,0.5)]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ReportsPage;
