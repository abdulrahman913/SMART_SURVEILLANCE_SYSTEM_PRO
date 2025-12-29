import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import cameraService from '../../services/camera.service';
import authService from '../../services/auth.service';

const CameraManagementPage = () => {
    const [cameras, setCameras] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ name: '', stream_url: '', location: '', status: 'online' });
    const navigate = useNavigate();

    useEffect(() => {
        if (!authService.getCurrentUser()) {
            navigate('/login');
            return;
        }
        fetchCameras();
    }, [navigate]);

    const fetchCameras = async () => {
        setLoading(true);
        try {
            const data = await cameraService.getCameras();
            setCameras(data);
        } catch (error) {
            console.error("Failed to fetch cameras", error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await cameraService.createCamera(formData);
            setShowModal(false);
            setFormData({ name: '', stream_url: '', location: '', status: 'online' });
            fetchCameras();
        } catch (error) {
            console.error("Error adding camera", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this camera?')) {
            try {
                // Assuming deleteCamera exists in service
                // await cameraService.deleteCamera(id);
                fetchCameras();
            } catch (error) {
                console.error("Error deleting camera", error);
            }
        }
    };

    return (
        <div className="flex bg-dark-bg text-gray-100 font-sans h-screen overflow-hidden">
            <Sidebar />

            <main className="flex-1 p-8 overflow-y-auto h-full custom-scrollbar">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white font-display">Camera Management</h2>
                        <p className="text-gray-400 mt-1">Configure and manage your video surveillance sources</p>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2 rounded-lg transition-all shadow-lg shadow-primary-500/20 flex items-center gap-2"
                    >
                        <span className="text-xl">+</span> Add Camera
                    </button>
                </header>

                <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/5 border-b border-white/10 text-gray-400 text-sm uppercase tracking-wider">
                                <th className="p-4">Status</th>
                                <th className="p-4">Name</th>
                                <th className="p-4">Location</th>
                                <th className="p-4">Stream URL</th>
                                <th className="p-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr><td colSpan="5" className="p-8 text-center text-gray-500 uppercase tracking-tighter animate-pulse">Synchronizing with cluster...</td></tr>
                            ) : cameras.map(cam => (
                                <tr key={cam.id} className="hover:bg-white/5 transition-colors">
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cam.status === 'online' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${cam.status === 'online' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                                            {cam.status}
                                        </span>
                                    </td>
                                    <td className="p-4 font-medium text-white">{cam.name}</td>
                                    <td className="p-4 text-gray-400">{cam.location}</td>
                                    <td className="p-4 text-gray-500 font-mono text-xs truncate max-w-[200px]">{cam.stream_url}</td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => handleDelete(cam.id)} className="text-red-400 hover:text-red-300 transition-colors text-sm">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>

            {showModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="glass-panel rounded-xl w-full max-w-lg border border-white/10 shadow-2xl">
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-white">Add New Camera</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white transition-colors text-2xl">&times;</button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Camera Name</label>
                                <input
                                    type="text" name="name" required
                                    value={formData.name} onChange={handleInputChange}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-primary-500"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Location</label>
                                <input
                                    type="text" name="location"
                                    value={formData.location} onChange={handleInputChange}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-primary-500"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Stream URL (RTSP/HTTP)</label>
                                <input
                                    type="text" name="stream_url" required
                                    value={formData.stream_url} onChange={handleInputChange}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none focus:border-primary-500 font-mono text-sm"
                                />
                            </div>
                            <div className="pt-4 flex justify-end gap-3">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg text-gray-300 hover:bg-white/5 transition-colors">Cancel</button>
                                <button type="submit" className="px-4 py-2 rounded-lg bg-primary-600 hover:bg-primary-500 text-white font-medium shadow-lg shadow-primary-500/20">Add Camera</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CameraManagementPage;
