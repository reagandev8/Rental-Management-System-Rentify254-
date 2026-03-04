import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api';

export default function Register() {
    const [role, setRole] = useState('landlord');
    const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await registerUser({ ...formData, role });
            alert('🎉 Account created successfully! Please log in.');
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Identity verification failed. Please check your data.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center p-6 relative overflow-hidden font-['Inter']">
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-80 h-80 bg-primary opacity-5 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-secondary opacity-5 rounded-full blur-3xl animate-pulse delay-700"></div>

            <div className="card w-full max-w-xl shadow-2xl bg-base-100 border border-base-200 rounded-[2.5rem] overflow-hidden animate-fade-up">

                <div className="grid grid-cols-1 md:grid-cols-5 h-full">
                    {/* Sidebar / Header info */}
                    <div className="md:col-span-2 bg-primary p-10 text-primary-content flex flex-col justify-between">
                        <div>
                            <Link to="/" className="inline-block w-35 h-12 pt-2 ps-4 rounded-xl bg-black/50 backdrop-blur-md flex items-center justify-center text-secondary font-bold text-xl shadow-lg mb-8 hover:scale-105 transition-transform">Rentify254</Link>
                            <h2 className="text-3xl font-black tracking-tighter mb-4 leading-tight">Join  <br />Today</h2>
                            <p className="opacity-70 text-sm font-medium">Verify your digital identity to start managing your premium portfolio or find your next dream home.</p>
                        </div>
                        <div className="mt-12 space-y-4">
                            <div className="flex items-center gap-3 text-sm opacity-80 font-semibold">
                                <div className="w-2 h-2 rounded-full bg-white shadow-lg shadow-white/50"></div>
                                Easy to use
                            </div>
                            <div className="flex items-center gap-3 text-sm opacity-80 font-semibold">
                                <div className="w-2 h-2 rounded-full bg-white shadow-lg shadow-white/50"></div>
                                Secure Encryption
                            </div>
                        </div>
                    </div>

                    {/* Main Form Area */}
                    <div className="md:col-span-3 card-body p-10 pt-8">
                        <div className="tabs tabs-boxed mb-8 p-1 bg-base-200 rounded-2xl">
                            <button
                                className={`tab flex-1 font-bold rounded-xl transition-all ${role === 'landlord' ? 'tab-active bg-primary text-primary-content shadow-lg' : ''}`}
                                onClick={() => setRole('landlord')}
                            >
                                Landlord
                            </button>
                            <button
                                className={`tab flex-1 font-bold rounded-xl transition-all ${role === 'tenant' ? 'tab-active bg-primary text-primary-content shadow-lg' : ''}`}
                                onClick={() => setRole('tenant')}
                            >
                                Tenant
                            </button>
                        </div>

                        {error && (
                            <div className="alert alert-error mb-6 py-3 rounded-2xl border-0 shadow-lg shadow-error/10 animate-shake">
                                <span className="text-[10px] font-black uppercase tracking-tight">{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleRegister} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label py-1"><span className="label-text-alt font-black opacity-100 text-[10px] tracking-widest">First Name</span></label>
                                    <input
                                        type="text"
                                        value={formData.firstName}
                                        onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                        placeholder="John"
                                        className="input input-bordered w-full h-12 bg-base-200 border-transparent focus:border-primary focus:bg-base-100 rounded-xl transition-all text-sm"
                                        required
                                    />
                                </div>
                                <div className="form-control">
                                    <label className="label py-1"><span className="label-text-alt font-black opacity-100 text-[10px] tracking-widest">Last Name</span></label>
                                    <input
                                        type="text"
                                        value={formData.lastName}
                                        onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                        placeholder="Doe"
                                        className="input input-bordered w-full h-12 bg-base-200 border-transparent focus:border-primary focus:bg-base-100 rounded-xl transition-all text-sm"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-control">
                                <label className="label py-1"><span className="label-text-alt font-black opacity-100 text-[9px] tracking-widest"> Email Address</span></label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="example@gmail.com"
                                    className="input input-bordered w-full h-12 bg-base-200 border-transparent focus:border-primary focus:bg-base-100 rounded-xl transition-all text-sm"
                                    required
                                />
                            </div>

                            <div className="form-control">
                                <label className="label py-1"><span className="label-text-alt font-black opacity-100 text-[10px] tracking-widest"> Password:</span></label>
                                <input
                                    type="password"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    placeholder="••••••••"
                                    className="input input-bordered w-full h-12 bg-base-200 border-transparent focus:border-primary focus:bg-base-100 rounded-xl transition-all text-sm"
                                    required
                                />
                                <p className="mt-2 text-[9px] opacity-100 font-bold uppercase italic">By registering, you agree to our digital protocols.</p>
                            </div>

                            <div className="form-control mt-8">
                                <button
                                    disabled={loading}
                                    className={`btn btn-primary w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform ${loading ? 'loading' : ''}`}
                                >
                                    {loading ? 'Registering...' : 'Register'}
                                </button>
                            </div>
                        </form>

                        <p className="text-center text-xs font-bold mt-8 opacity-60">
                            Already Registered? <Link to="/login" className="text-primary opacity-100 font-black hover:underline underline-offset-4">Login</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
