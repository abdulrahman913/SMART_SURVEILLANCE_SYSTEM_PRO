import React, { useState } from 'react';

const UserManagementPage = () => {
    const [users, setUsers] = useState([
        { id: 1, name: 'Admin User', email: 'admin@surveillance.pro', role: 'Super Admin', status: 'Active' },
        { id: 2, name: 'Security Chief', email: 'chief@surveillance.pro', role: 'Manager', status: 'Active' },
        { id: 3, name: 'Operator A', email: 'op.a@surveillance.pro', role: 'Operator', status: 'Active' },
        { id: 4, name: 'Maintenance Tech', email: 'tech@surveillance.pro', role: 'Technician', status: 'Suspended' },
    ]);

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Access Control</h1>
                    <p className="text-dark-muted mt-1">Manage system users and their permission levels.</p>
                </div>
                <button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-glow flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    New User
                </button>
            </header>

            <div className="glass-panel rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider">User Profile</th>
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider">Role</th>
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider">Last Login</th>
                            <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500/20 to-accent-purple/20 flex items-center justify-center text-primary-400 font-bold border border-white/10">
                                            {user.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white">{user.name}</p>
                                            <p className="text-xs text-dark-muted">{user.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-dark-text">
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'Active' ? 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]' : 'bg-red-400'}`} />
                                        <span className="text-sm text-dark-text">{user.status}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <p className="text-xs text-dark-muted text-nowrap">2 hours ago</p>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex justify-end gap-2">
                                        <button className="p-2 text-dark-muted hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                            </svg>
                                        </button>
                                        <button className="p-2 text-dark-muted hover:text-accent-rose transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagementPage;
