import { Link } from 'react-router-dom';

export default function Home() {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    return (
        <div className="min-h-screen bg-base-100 flex flex-col font-['Inter'] selection:bg-primary selection:text-primary-content">

            {/* Top Navigation Bar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-base-100/70 backdrop-blur-md border-b border-base-200">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-content font-bold text-xl shadow-lg ring-4 ring-primary/10">R</div>
                        <span className="text-2xl font-black tracking-tighter text-base-content">Rentify254</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-widest opacity-70">
                        <a href="#features" className="hover:text-primary transition-colors">Features</a>
                        <a href="#solutions" className="hover:text-primary transition-colors">Solutions</a>
                        <a href="#about" className="hover:text-primary transition-colors">About</a>
                    </div>

                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/hero-bg.png"
                        alt="Background"
                        className="w-full h-full object-cover opacity-100 brightness-[0.7] grayscale-[0.2]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-base-100 via-transparent to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-6 text-center animate-fade-up">
                    <div className="inline-block py-2 px-4 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-primary font-bold text-xs uppercase tracking-[0.2em] mb-8">
                        The Future of Real Estate Management
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.1] mb-8 tracking-tighter">
                        Experience <span className="text-primary italic">Seamless</span> Living.
                    </h1>
                    <p className="text-xl md:text-2xl text-primary/80 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
                        Rentify254 bridges the gap between landlords and tenants with an ultra-modern, all-in-one ecosystem for the next generation.
                    </p>

                </div>
            </section>

            {/* Stats Section */}


            {/* Features Section */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">Everything you need. <br /><span className="text-primary italic">None of the stress.</span></h2>
                        <p className="text-lg opacity-60 max-w-xl mx-auto italic font-medium">We've built specialized tools for both sides of the rental experience.</p>
                    </div>

                    <div id="solutions" className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="glass-card rounded-[2.5rem] p-10 border border-base-200 shadow-xl animate-fade-up stagger-1">
                            <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary text-3xl mb-8 shadow-inner">🏢</div>
                            <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Smart Portfolio</h3>
                            <p className="opacity-60 leading-relaxed mb-6">Landlords can manage entire blocks of apartments, track room availability, and monitor vacancy rates in real-time.</p>
                            <ul className="space-y-3 opacity-80 text-sm font-semibold">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Multi-room Management</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Digital Lease Signing</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Revenue Analytics</li>
                            </ul>
                        </div>

                        <div className="glass-card rounded-[2.5rem] p-10 border-2 border-primary bg-primary/5 shadow-2xl relative overflow-hidden animate-fade-up stagger-2">
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary opacity-10 rounded-full blur-2xl"></div>
                            <div className="w-16 h-16 rounded-3xl bg-primary flex items-center justify-center text-primary-content text-3xl mb-8 shadow-lg">💳</div>
                            <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Seamless Payments</h3>
                            <p className="opacity-70 leading-relaxed mb-6">Automated billing and one-click rent payments for tenants. Secure, fast, and completely digital ledger for everyone.</p>
                            <ul className="space-y-3 opacity-90 text-sm font-bold">
                                <li className="flex items-center gap-2 font-black text-primary"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Instant Rent Tracking</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Payment Reminders</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Digital Receipts</li>
                            </ul>
                        </div>

                        <div className="glass-card rounded-[2.5rem] p-10 border border-base-200 shadow-xl animate-fade-up stagger-3">
                            <div className="w-16 h-16 rounded-3xl bg-secondary/10 flex items-center justify-center text-secondary text-3xl mb-8 shadow-inner">📩</div>
                            <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">Direct Inbox</h3>
                            <p className="opacity-60 leading-relaxed mb-6">Clear communication lines between prospective tenants and landlords. Inquire about properties and chat instantly.</p>
                            <ul className="space-y-3 opacity-80 text-sm font-semibold">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Real-time Notifications</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Inquiry Tracking</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Verified Profiles</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section id="about" className="py-20 px-6">
                <div className="max-w-6xl mx-auto rounded-[3.5rem] bg-neutral p-12 md:p-24 text-neutral-content relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
                    <div className="relative z-10 text-center">
                        <h2 className="text-4xl md:text-5xl font-black mb-8 max-w-3xl mx-auto tracking-tighter leading-tight">Ready to transform your <br /><span className="text-primary italic line-through">rental stress</span> into success?</h2>
                        <div className="flex flex-col md:flex-row gap-4 justify-center">
                            <Link to="/register" className="btn btn-primary btn-lg rounded-full px-12 h-16 shadow-xl shadow-primary/20">Create My Account</Link>
                            <Link to="/login" className="btn btn-outline btn-lg rounded-full px-12 h-16 text-white border-white/20">Sign In to Portal</Link>
                        </div>
                        <p className="mt-8 opacity-40 text-sm font-medium italic">Highly recommended by over 2,000 professional property managers.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-base-100 pt-24 pb-12 border-t border-base-200">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-content font-bold text-lg shadow-lg">R</div>
                            <span className="text-xl font-black tracking-tight">Rentify254</span>
                        </div>
                        <p className="text-base-content/50 max-w-sm mb-8 leading-relaxed italic">
                            Redefining the standard of living through technology, transparency, and top-tier design. Made for the builders and the residents of tomorrow.
                        </p>
                        <div className="flex gap-4">
                            {['🐦', '📘', '📸', '🔗'].map(icon => (
                                <button key={icon} className="btn btn-circle btn-sm btn-ghost bg-base-200 hover:bg-primary hover:text-primary-content transition-all">{icon}</button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-black uppercase tracking-widest text-xs mb-8 opacity-40">Platform</h4>
                        <ul className="space-y-4 font-semibold text-sm opacity-70">
                            <li><a href="#" className="hover:text-primary">Listings</a></li>
                            <li><a href="#" className="hover:text-primary">Landlord Tools</a></li>
                            <li><a href="#" className="hover:text-primary">Tenant Portal</a></li>
                            <li><a href="#" className="hover:text-primary">Financial Logic</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-black uppercase tracking-widest text-xs mb-8 opacity-40">Company</h4>
                        <ul className="space-y-4 font-semibold text-sm opacity-70">
                            <li><a href="#" className="hover:text-primary">Our Vision</a></li>
                            <li><a href="#" className="hover:text-primary">Security</a></li>
                            <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-base-200 text-center">
                    <p className="text-xs font-black uppercase tracking-[0.3em] opacity-30">© 2026 Rentify254 Ecosystem. All rights reserved.</p>
                </div>
            </footer>

        </div>
    );
}
