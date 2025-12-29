import React, { useState, useEffect } from 'react';

const CameraManagementPage = () => {
    const [cameras, setCameras] = useState([
        { id: 1, name: 'Main Entrance', location: 'Gate A', status: 'Active', url: 'rtsp://...' },
        { id: 2, name: 'Parking Lot', location: 'Zone 1', status: 'Active', url: 'rtsp://...' },
        { id: 3, name: 'Server Room', location: 'Floor 2', status: 'Inactive', url: 'rtsp://...' },
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Camera Management</h1>
                    <p className="text-dark-muted mt-1">Add, update or remove surveillance cameras.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-glow flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add New Camera
                </button>
            </header>

            {/* Camera Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cameras.map((camera) => (
                    <div key={camera.id} className="glass-panel rounded-2xl overflow-hidden group">
                        {/* Camera Preview Placeholder */}
                        <div className="aspect-video bg-black/40 relative flex items-center justify-center border-b border-white/5">
                            <svg className="w-12 h-12 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            <div className="absolute top-4 left-4">
                                <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${camera.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                    }`}>
                                    {camera.status}
                                </span>
                            </div>
                            <div className="absolute inset-0 bg-primary-500/0 group-hover:bg-primary-500/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <button className="bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-white/20 transition-all">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="p-5">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors">{camera.name}</h3>
                                    <p className="text-sm text-dark-muted">{camera.location}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 text-dark-muted hover:text-white transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                        </svg>
                                    </button>
                                    <button className="p-2 text-dark-muted hover:text-accent-rose transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-dark-muted">
                                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span>Steady Stream: 1080p @ 30fps</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Modal Placeholder */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-dark-card w-full max-w-md rounded-2xl border border-white/10 shadow-glass p-8 relative">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-6 right-6 text-dark-muted hover:text-white transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <h2 className="text-2xl font-bold text-white mb-2">Add New Camera</h2>
                        <p className="text-dark-muted mb-8">Enter camera details to register a new stream.</p>

                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-dark-muted mb-2">Camera Name</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary-500 transition-colors" placeholder="e.g. Lobby Entrance" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-dark-muted mb-2">RTSP URL</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary-500 transition-colors" placeholder="rtsp://admin:pass@ip:port/stream" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-dark-muted mb-2">Location</label>
                                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-primary-500 transition-colors" placeholder="e.g. Building 4, Floor 1" />
                            </div>
                            <button type="button" className="w-full bg-primary-500 hover:bg-primary-600 text-white font-bold py-4 rounded-xl transition-all shadow-glow mt-4">
                                Add Camera
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CameraManagementPage;
