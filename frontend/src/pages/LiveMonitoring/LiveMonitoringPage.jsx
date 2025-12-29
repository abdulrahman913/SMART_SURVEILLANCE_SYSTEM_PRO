import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import authService from '../../services/auth.service';
import cameraService from '../../services/camera.service';

const LiveMonitoringPage = () => {
    const [gridCols, setGridCols] = useState(2); // 1=1x1, 2=2x2, 3=3x3
    const [feeds, setFeeds] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!authService.getCurrentUser()) {
            navigate('/login');
            return;
        }

        const fetchFeeds = async () => {
            try {
                const data = await cameraService.getCameras();
                setFeeds(data);
            } catch (error) {
                console.error("Failed to fetch camera feeds", error);
            }
        };

        fetchFeeds();
    }, [navigate]);

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    const getGridClass = () => {
        switch (gridSize) {
            case 1: return 'grid-cols-1';
            case 2: return 'grid-cols-1 md:grid-cols-2';
            case 3: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
            case 4: return 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';
            default: return 'grid-cols-1 md:grid-cols-2';
        }
    };

    return (
        <div className="flex h-screen bg-dark-bg text-gray-100 font-sans">
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 flex flex-col h-full overflow-hidden">
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-dark-bg/80 backdrop-blur-sm z-10 shrink-0">
                    <div className="flex items-center gap-4">
                        <h2 className="text-lg font-bold text-white font-display">Live Monitoring</h2>
                        <div className="h-6 w-px bg-white/10"></div>

                        {/* Grid Controls */}
                        <div className="flex bg-white/5 rounded-lg p-1 gap-1">
                            <button
                                onClick={() => setGridSize(1)}
                                className={`p-1.5 rounded ${gridSize === 1 ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
                                title="Single View"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4h12v12H4z" /></svg>
                            </button>
                            <button
                                onClick={() => setGridSize(2)}
                                className={`p-1.5 rounded ${gridSize === 2 ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
                                title="2x2 Grid"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4h5v5H4zM11 4h5v5h-5zM4 11h5v5H4zM11 11h5v5h-5z" /></svg>
                            </button>
                            <button
                                onClick={() => setGridSize(3)}
                                className={`p-1.5 rounded ${gridSize === 3 ? 'bg-white/10 text-white' : 'text-gray-400 hover:text-white'}`}
                                title="3x3 Grid"
                            >
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4h3v3H4zM8 4h3v3H8zM12 4h3v3h-3zM4 8h3v3H4zM8 8h3v3H8zM12 8h3v3h-3zM4 12h3v3H4zM8 12h3v3H8zM12 12h3v3h-3z" /></svg>
                            </button>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-4 bg-black/20">
                    <div className={`grid ${getGridClass()} gap-4 h-full content-start`}>
                        {cameras.map(cam => (
                            <div key={cam.id} className="relative bg-black rounded-lg overflow-hidden border border-white/10 flex flex-col group h-full">
                                {/* Header Overlay */}
                                <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/80 to-transparent z-10 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${cam.status === 'online' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                                        <span className="text-white text-xs font-medium">{cam.name}</span>
                                    </div>
                                    <button className="text-gray-300 hover:text-white">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"></path></svg>
                                    </button>
                                </div>

                                {/* Video Area (Simulated) */}
                                <div className="flex-1 bg-gray-900 relative flex items-center justify-center min-h-[250px]">
                                    {cam.status === 'online' ? (
                                        <div className="text-center">
                                            <div className="text-gray-600 text-xs mb-2">{cam.rtsp_url || 'LIVE STREAM'}</div>
                                            {/* Placeholder for Video Component */}
                                            <div className="w-16 h-16 border-2 border-gray-700 rounded-full flex items-center justify-center mx-auto text-gray-700">
                                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" /></svg>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-center text-red-500/50 flex flex-col items-center">
                                            <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
                                            <span className="text-sm font-medium">Signal Lost</span>
                                        </div>
                                    )}

                                    {/* Timestamp Overlay */}
                                    <div className="absolute bottom-3 right-3 text-[10px] font-mono text-white/50 bg-black/50 px-2 py-0.5 rounded">
                                        {new Date().toLocaleTimeString()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LiveMonitoringPage;
