import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import authService from '../../services/auth.service';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [step, setStep] = useState(1); // 1: Form, 2: Confirmation
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await authService.requestPasswordReset(email);
            setStep(2);
        } catch (err) {
            // For security, we might not want to show precise errors, but for UX we often do.
            setError(err.email?.[0] || err.detail || 'An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-bg bg-gradient-dark relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] right-[10%] w-[50%] h-[50%] bg-accent-teal/10 rounded-full blur-[100px]"></div>
            </div>

            <div className="glass-panel p-8 rounded-2xl w-full max-w-md relative z-10 border border-white/5">
                {step === 1 ? (
                    <>
                        <h2 className="text-2xl font-bold mb-4 text-white font-display">Forgot Password</h2>
                        <p className="text-gray-400 mb-6 text-sm">
                            Enter your email address and we'll send you a link to reset your password.
                        </p>

                        {error && (
                            <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-6 text-sm">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-gray-300 text-sm font-medium mb-2">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-dark-bg/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all placeholder-gray-500"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary-600 hover:bg-primary-500 text-white font-semibold py-3 rounded-lg transition-all shadow-lg shadow-primary-500/25 disabled:opacity-50"
                            >
                                {loading ? 'Sending Link...' : 'Send Reset Link'}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
                                &larr; Back to Log in
                            </Link>
                        </div>
                    </>
                ) : (
                    <div className="text-center">
                        <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-4 text-white font-display">Check Your Email</h2>
                        <p className="text-gray-400 mb-8 text-sm">
                            We've sent password reset instructions to <strong>{email}</strong>. The link will expire in 1 hour.
                        </p>

                        <div className="bg-white/5 rounded-lg p-4 mb-6 text-sm text-gray-300 text-left">
                            <p><strong>Steps to follow:</strong></p>
                            <ol className="list-decimal list-inside space-y-1 mt-2 text-gray-400">
                                <li>Check your inbox (and spam folder)</li>
                                <li>Click the link in the email</li>
                                <li>Create a new secure password</li>
                            </ol>
                        </div>

                        <div className="space-y-4">
                            <button
                                onClick={() => setStep(1)}
                                className="text-primary-400 hover:text-primary-300 text-sm font-medium block w-full"
                            >
                                Didn't receive the email? Click to resend
                            </button>

                            <Link to="/login" className="inline-block px-6 py-2 border border-white/10 rounded-lg text-white hover:bg-white/5 transition-colors text-sm">
                                Back to Log in
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
