import React, { useState } from 'react';

const WantedPersonsPage = () => {
    const [targets, setTargets] = useState([
        { id: 1, name: 'John Doe', category: 'Blacklist', priority: 'High', lastSeen: '2025-12-28', status: 'Active' },
        { id: 2, name: 'Jane Smith', category: 'V.I.P', priority: 'Medium', lastSeen: '2025-12-25', status: 'Active' },
        { id: 3, name: 'Unknown Target', category: 'Suspicious', priority: 'Low', lastSeen: 'Never', status: 'Inactive' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Target Tracking</h1>
                    <p className="text-dark-muted mt-1">Manage individuals for automated facial recognition alerts.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-accent-teal hover:bg-teal-600 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-glow flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    Register Target
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {targets.map((target) => (
                    <div key={target.id} className="glass-panel rounded-2xl p-6 group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-teal/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-accent-teal/10 transition-colors" />

                        <div className="relative z-10">
                            <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 mb-6 flex items-center justify-center overflow-hidden">
                                <svg className="w-10 h-10 text-dark-muted group-hover:text-accent-teal transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                            </div>

                            <div className="mb-4">
                                <h3 className="text-xl font-bold text-white mb-1">{target.name}</h3>
                                <p className="text-xs font-bold text-accent-teal uppercase tracking-widest">{target.category}</p>
                            </div>

                            <div className="space-y-3 pt-4 border-t border-white/5">
                                <div className="flex justify-between text-sm">
                                    <span className="text-dark-muted">Priority:</span>
                                    <span className={`font-bold ${target.priority === 'High' ? 'text-accent-rose' : 'text-white'}`}>{target.priority}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-dark-muted">Last Seen:</span>
                                    <span className="text-white">{target.lastSeen}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-dark-muted">Status:</span>
                                    <span className={target.status === 'Active' ? 'text-green-400' : 'text-red-400'}>{target.status}</span>
                                </div>
                            </div>

                            <div className="mt-6 flex gap-2">
                                <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all border border-white/5">Edit Profile</button>
                                <button className="p-2 bg-white/5 hover:bg-accent-rose/20 hover:text-accent-rose rounded-lg transition-all border border-white/5">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-dark-card w-full max-w-lg rounded-2xl border border-white/10 shadow-glass p-8 relative">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-6 right-6 text-dark-muted hover:text-white transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <h2 className="text-2xl font-bold text-white mb-2">Register New Target</h2>
                        <p className="text-dark-muted mb-8">Upload a photo and details for automated recognition.</p>

                        <form className="space-y-6">
                            <div className="flex gap-6">
                                <div className="w-32 h-32 rounded-2xl bg-white/5 border-2 border-dashed border-white/10 flex flex-col items-center justify-center cursor-pointer hover:border-accent-teal transition-colors shrink-0">
                                    <svg className="w-8 h-8 text-dark-muted mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-[10px] text-dark-muted font-bold uppercase tracking-wider">Upload ID</span>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-dark-muted mb-2">Full Name</label>
                                        <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-teal transition-colors" placeholder="e.g. John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-dark-muted mb-2">Category</label>
                                        <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-teal transition-colors">
                                            <option>Blacklist</option>
                                            <option>V.I.P</option>
                                            <option>Staff</option>
                                            <option>Suspicious</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-dark-muted mb-2">Priority Level</label>
                                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-teal transition-colors">
                                        <option>High</option>
                                        <option>Medium</option>
                                        <option>Low</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-dark-muted mb-2">Tracking ID</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-accent-teal transition-colors" placeholder="Generated automatically" disabled />
                                </div>
                            </div>

                            <button type="button" className="w-full bg-accent-teal hover:bg-teal-600 text-white font-bold py-4 rounded-xl transition-all shadow-glow mt-4">
                                Register Target & Sync AI
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WantedPersonsPage;
