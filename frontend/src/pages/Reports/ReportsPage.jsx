import React from 'react';

const ReportsPage = () => {
    const reportHistory = [
        { id: 1, name: 'Daily Security Summary', date: 'Dec 29, 2025', size: '2.4 MB', type: 'PDF' },
        { id: 2, name: 'Weekly Incident Report', date: 'Dec 24, 2025', size: '15.1 MB', type: 'XLSX' },
        { id: 3, name: 'Facial Match Log Q4', date: 'Dec 01, 2025', size: '8.9 MB', type: 'PDF' },
        { id: 4, name: 'System Performance Audit', date: 'Nov 15, 2025', size: '1.2 MB', type: 'CSV' },
    ];

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-white">Analytics & Reports</h1>
                <p className="text-dark-muted mt-1">Generate and download detailed analytics for your system.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Generate Report Section */}
                <div className="lg:col-span-1 glass-panel p-8 rounded-2xl flex flex-col">
                    <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 2v-6m0 10v4a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2m3 2h10a2 2 0 012 2v10a2 2 0 01-2 2h-3" />
                        </svg>
                        Generate New Report
                    </h2>

                    <form className="space-y-6 flex-1">
                        <div>
                            <label className="block text-sm font-medium text-dark-muted mb-2">Report Type</label>
                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary-500 transition-colors">
                                <option>Incident Summary</option>
                                <option>Camera Uptime</option>
                                <option>Target Recognition History</option>
                                <option>System Audit Log</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-dark-muted mb-2">Start Date</label>
                                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary-500 transition-colors" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-dark-muted mb-2">End Date</label>
                                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary-500 transition-colors" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-dark-muted mb-2">Format</label>
                            <div className="grid grid-cols-3 gap-2">
                                {['PDF', 'Excel', 'CSV'].map(fmt => (
                                    <button key={fmt} type="button" className="py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold hover:bg-white/10 transition-all">{fmt}</button>
                                ))}
                            </div>
                        </div>

                        <button type="button" className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 rounded-xl transition-all shadow-glow mt-auto">
                            Compile Report
                        </button>
                    </form>
                </div>

                {/* Report History */}
                <div className="lg:col-span-2 glass-panel p-8 rounded-2xl">
                    <h2 className="text-xl font-bold text-white mb-6">Generated Archive</h2>
                    <div className="space-y-4">
                        {reportHistory.map(report => (
                            <div key={report.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xs ${report.type === 'PDF' ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'
                                        }`}>
                                        {report.type}
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white">{report.name}</h3>
                                        <p className="text-xs text-dark-muted">{report.date} • {report.size}</p>
                                    </div>
                                </div>
                                <button className="p-3 bg-white/5 rounded-full text-dark-muted hover:text-primary-400 hover:bg-primary-500/10 transition-all">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Analytics Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Avg Identity Match Match Accuracy', value: '98.4%', trend: '+0.2%' },
                    { label: 'System Uptime (Monthly)', value: '99.98%', trend: 'Stable' },
                    { label: 'Daily Data Throughput', value: '1.2 TB', trend: '+12%' },
                ].map((stat, i) => (
                    <div key={i} className="glass-panel p-6 rounded-2xl border-l-4 border-primary-500">
                        <p className="text-xs font-bold text-dark-muted uppercase tracking-widest mb-2">{stat.label}</p>
                        <div className="flex justify-between items-end">
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                            <span className="text-[10px] text-accent-teal font-bold">{stat.trend}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReportsPage;
