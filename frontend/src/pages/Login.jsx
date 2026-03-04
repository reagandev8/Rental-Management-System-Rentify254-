import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api';

export default function Login() {
    const [role, setRole] = useState('landlord');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const { data } = await loginUser({ email, password, role });
            localStorage.setItem('userInfo', JSON.stringify(data));
            if (role === 'landlord') {
                navigate('/landlord/dashboard');
            } else {
                navigate('/tenant/dashboard');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center p-6 relative overflow-hidden font-['Inter']">
            {/* Abstract Background Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-primary opacity-5 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 -right-4 w-96 h-96 bg-secondary opacity-5 rounded-full blur-3xl animate-pulse delay-700"></div>

            <div className="card w-full max-w-md shadow-2xl bg-base-100 border border-base-200 rounded-[2.5rem] overflow-hidden animate-fade-up">
                <div className="bg-primary p-12 text-primary-content text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-neutral/10 backdrop-blur-sm pointer-events-none"></div>
                    <Link to="/" className="inline-block w-35 h-12 pt-2 ps-4 rounded-xl bg-black/50 backdrop-blur-md flex items-center justify-center text-secondary font-bold text-xl shadow-lg mb-8 hover:scale-105 transition-transform">Rentify254</Link>
                    <h2 className="text-4xl font-black tracking-tighter relative z-10">Welcome Home</h2>
                    <p className="opacity-70 text-sm font-medium mt-2 relative z-10">Enter your credentials to manage your ecosystem.</p>
                </div>

                <div className="card-body p-10 pt-8">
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
                            <span className="text-xs font-bold uppercase tracking-tight">{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="form-control">
                            <label className="label py-1"><span className="label-text-alt font-black opacity-100 text-[10px] tracking-widest">Email:</span></label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="example@gmail.com"
                                className="input input-bordered w-full h-14 bg-base-200 border-transparent focus:border-primary focus:bg-base-100 rounded-2xl transition-all"
                                required
                            />
                        </div>
                        <div className="form-control">
                            <label className="label py-1"><span className="label-text-alt font-black opacity-100 text-[10px] tracking-widest">Password:</span></label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="input input-bordered w-full h-14 bg-base-200 border-transparent focus:border-primary focus:bg-base-100 rounded-2xl transition-all"
                                required
                            />

                        </div>
                        <div className="form-control mt-8">
                            <button
                                disabled={loading}
                                className={`btn btn-primary w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform ${loading ? 'loading' : ''}`}
                            >
                                {loading ? 'Authenticating...' : `Login as ${role.toUpperCase()}`}
                            </button>
                        </div>
                    </form>

                    <div className="divider my-8 opacity-20 uppercase font-black text-[10px] tracking-[0.5em]">Global Entry</div>

                    <p className="text-center text-sm font-medium opacity-60">
                        New to the network? <Link to="/register" className="text-primary font-black hover:underline underline-offset-4">Click to Register</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
