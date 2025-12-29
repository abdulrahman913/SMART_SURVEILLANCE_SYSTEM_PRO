import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import authService from '../../services/auth.service';

const ResetPasswordPage = () => {
    const { uid, token } = useParams();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [verifying, setVerifying] = useState(true);
    const [validLink, setValidLink] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    // Simple password strength check
    const calculateStrength = (pwd) => {
        let score = 0;
        if (!pwd) return 0;
        if (pwd.length > 7) score += 1;
        if (/[A-Z]/.test(pwd)) score += 1;
        if (/[0-9]/.test(pwd)) score += 1;
        if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
        return score; // 0-4
    };

    const strength = calculateStrength(password);
    const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
    const strengthColors = ['bg-red-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500'];

    useEffect(() => {
        const verify = async () => {
            try {
                await authService.verifyResetToken(uid, token);
                setValidLink(true);
            } catch (err) {
                setValidLink(false);
            } finally {
                setVerifying(false);
            }
        };
        verify();
    }, [uid, token]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (strength < 2) {
            setError("Password is too weak. Include numbers or symbols.");
            return;
        }

        setLoading(true);
        try {
            await authService.confirmPasswordReset(uid, token, password, confirmPassword);
            setSuccess(true);
        } catch (err) {
            setError(err.detail || err.password?.[0] || 'Failed to reset password.');
        } finally {
            setLoading(false);
        }
    };

    if (verifying) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark-bg text-white">
                <div className="animate-pulse">Verifying secure link...</div>
            </div>
        );
    }

    if (!validLink) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark-bg bg-gradient-dark">
                <div className="glass-panel p-8 rounded-2xl w-full max-w-md text-center border border-red-500/20">
                    <div className="text-red-500 text-5xl mb-4">&times;</div>
                    <h2 className="text-2xl font-bold mb-2 text-white">Invalid or Expired Link</h2>
                    <p className="text-gray-400 mb-6">This password reset link is invalid or has expired.</p>
                    <Link to="/forgot-password" className="text-primary-400 hover:text-white underline">Request a new link</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-bg bg-gradient-dark relative">
            <div className="glass-panel p-8 rounded-2xl w-full max-w-md border border-white/5 relative z-10">
                {success ? (
                    <div className="text-center">
                        <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-4 text-white">Password Changed!</h2>
                        <p className="text-gray-400 mb-8">
                            Your password has been successfully updated. You can now sign in with your new credentials.
                        </p>
                        <p className="bg-yellow-500/10 text-yellow-200 text-xs p-3 rounded mb-6">
                            Security Tip: For your safety, we recommend logging out of all other active sessions.
                        </p>
                        <Link to="/login" className="block w-full bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 rounded-lg text-center transition-all shadow-lg shadow-primary-500/25">
                            Sign In Now
                        </Link>
                    </div>
                ) : (
                    <>
                        <h2 className="text-2xl font-bold mb-6 text-white font-display">Reset Password</h2>
                        {error && (
                            <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-6 text-sm">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">New Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-all font-mono"
                                    placeholder="••••••••"
                                    required
                                />
                                {/* Strength Meter */}
                                {password && (
                                    <div className="mt-2">
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-gray-400">Strength</span>
                                            <span className={`${strengthColors[Math.max(0, strength - 1)].replace('bg-', 'text-')}`}>{strengthLabels[Math.max(0, strength - 1)]}</span>
                                        </div>
                                        <div className="flex gap-1 h-1">
                                            {[1, 2, 3, 4].map((level) => (
                                                <div
                                                    key={level}
                                                    className={`flex-1 rounded-full ${strength >= level ? strengthColors[strength - 1] : 'bg-gray-700'}`}
                                                ></div>
                                            ))}
                                        </div>
                                        <ul className="text-xs text-gray-500 mt-2 space-y-1">
                                            <li className={password.length >= 8 ? 'text-green-400' : ''}>• Min 8 characters</li>
                                            <li className={/[0-9]/.test(password) ? 'text-green-400' : ''}>• Includes numbers</li>
                                        </ul>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">Confirm Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition-all font-mono"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary-600 hover:bg-primary-500 text-white font-semibold py-3 rounded-lg transition-all shadow-lg shadow-primary-500/25 disabled:opacity-50"
                            >
                                {loading ? 'Updating...' : 'Change Password'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default ResetPasswordPage;
