import React, { useState } from 'react';

const LiveMonitoringPage = () => {
    const [layout, setLayout] = useState('grid-4'); // grid-4, grid-9, focus
    const cameras = [
        { id: 1, name: 'Main Entrance' },
        { id: 2, name: 'Parking Lot 1' },
        { id: 3, name: 'Server Core' },
        { id: 4, name: 'Loading Dock' },
    ];

    return (
        <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Live Monitoring</h1>
                    <div className="flex items-center gap-2 mt-1">
                        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                        <p className="text-dark-muted text-sm">Real-time surveillance link established.</p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => setLayout('grid-4')}
                        className={`p-2 rounded-lg border transition-all ${layout === 'grid-4' ? 'bg-primary-500/20 border-primary-500 text-primary-400' : 'bg-white/5 border-white/10 text-dark-muted hover:text-white'}`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => setLayout('grid-1')}
                        className={`p-2 rounded-lg border transition-all ${layout === 'grid-1' ? 'bg-primary-500/20 border-primary-500 text-primary-400' : 'bg-white/5 border-white/10 text-dark-muted hover:text-white'}`}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
                        </svg>
                    </button>
                </div>
            </header>

            {/* Video Streams Container */}
            <div className={`flex-1 grid gap-4 transition-all duration-500 ${layout === 'grid-4' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {cameras.map((cam) => (
                    <div key={cam.id} className="glass-panel rounded-2xl overflow-hidden relative group">
                        {/* Video Mockup */}
                        <div className="absolute inset-0 bg-black flex items-center justify-center">
                            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000_100%)] flex flex-col items-center justify-center opacity-40">
                                <svg className="w-16 h-16 text-primary-500/20 mb-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                <span className="text-dark-muted text-sm font-medium tracking-widest uppercase">Connecting...</span>
                            </div>
                        </div>

                        {/* Stream Overlay */}
                        <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
                            <div className="flex justify-between items-start">
                                <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-2 pointer-events-auto">
                                    <span className="w-2 h-2 rounded-full bg-accent-rose animate-ping" />
                                    <span className="text-white text-xs font-bold uppercase">{cam.name}</span>
                                </div>
                                <div className="flex gap-2 pointer-events-auto opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="bg-black/60 backdrop-blur-md p-1.5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className="flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-[10px] text-white/40 font-mono">192.168.1.45 • 4.2 MB/s</span>
                                <div className="flex gap-4 pointer-events-auto">
                                    <button className="text-white/60 hover:text-white transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LiveMonitoringPage;
