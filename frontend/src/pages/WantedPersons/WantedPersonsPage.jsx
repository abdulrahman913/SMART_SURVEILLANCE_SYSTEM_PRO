import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import authService from '../../services/auth.service';
import wantedService from '../../services/wanted.service';

const WantedPersonsPage = () => {
    const [persons, setPersons] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!authService.getCurrentUser()) {
            navigate('/login');
            return;
        }

        const fetchPersons = async () => {
            try {
                const data = await wantedService.getWantedPersons();
                setPersons(data);
            } catch (error) {
                console.error("Failed to fetch wanted persons", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPersons();
    }, [navigate]);

    return (
        <div className="flex h-screen bg-dark-bg text-gray-100 font-sans overflow-hidden">
            <Sidebar />

            <main className="flex-1 p-8 overflow-y-auto h-full custom-scrollbar">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white font-display">Wanted Persons</h2>
                        <p className="text-gray-400 mt-1">Database of flagged targets for facial recognition</p>
                    </div>
                    <button className="bg-accent-teal hover:bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        Add Target
                    </button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {persons.map(p => (
                        <div key={p.id} className="glass-panel p-6 rounded-xl border border-white/10 hover:border-primary-500/30 transition-all group">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-20 h-20 bg-white/5 rounded-lg flex items-center justify-center border border-white/5 group-hover:border-primary-500/30 transition-colors overflow-hidden">
                                    <svg className="w-12 h-12 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                                    </svg>
                                </div>
                                <span className={`px-2 py-1 rounded text-[10px] uppercase font-bold tracking-wider ${p.threat_level === 'high' ? 'bg-red-500/10 text-red-500' :
                                    p.threat_level === 'medium' ? 'bg-orange-500/10 text-orange-500' :
                                        'bg-green-500/10 text-green-500'
                                    }`}>
                                    {p.threat_level} Threat
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1">{p.name}</h3>
                            <p className="text-primary-400 text-sm mb-4">Alias: {p.alias}</p>
                            <div className="space-y-3 py-4 border-y border-white/5">
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-500 italic">Last Seen Area</span>
                                    <span className="text-gray-300 font-medium">{p.last_seen_area}</span>
                                </div>
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-500 italic">Tracking Status</span>
                                    <span className="text-accent-teal font-medium uppercase tracking-tighter">{p.status}</span>
                                </div>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <button className="flex-1 bg-white/5 hover:bg-white/10 text-xs py-2 rounded-lg transition-colors">View Logs</button>
                                <button className="flex-1 bg-white/5 hover:bg-white/10 text-xs py-2 rounded-lg transition-colors">Edit File</button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default WantedPersonsPage;
