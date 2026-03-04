import { Outlet, Link, useNavigate } from 'react-router-dom';

export default function Layout({ role }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/login');
    };

    const landlordLinks = [
        { title: 'Properties', path: '/landlord/properties', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
        { title: 'Tenants', path: '/landlord/tenants', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
        { title: 'Inbox', path: '/landlord/inquiries', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
        { title: 'Financials', path: '/landlord/financials', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
    ];

    const tenantLinks = [
        { title: 'Dashboard', path: '/tenant/dashboard', icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z' },
        { title: 'Browse Properties', path: '/tenant/browse', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' },
        { title: 'Payments', path: '/tenant/payments', icon: 'M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z' },
        { title: 'My Inquiries', path: '/tenant/inquiries', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' }
    ];

    const links = role === 'landlord' ? landlordLinks : tenantLinks;

    return (
        <div className="drawer lg:drawer-open rounded-box shadow-xl min-h-screen">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col items-center justify-start bg-base-200">

                {/* Navbar */}
                <div className="w-full navbar bg-base-100 shadow-md">
                    <div className="flex-none lg:hidden">
                        <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-6 h-6 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        </label>
                    </div>
                    <div
                        className="flex-1 px-4 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary ">
                        Rentify254 {role === 'landlord' ? 'Landlord' : 'Tenant'} Portal
                    </div>
                    <div className="flex-none hidden lg:block">
                        <div className="dropdown dropdown-end">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                                <div className="w-10 rounded-full border-2 border-primary">
                                    <img src="https://ui-avatars.com/api/?name=User&background=random" />
                                </div>
                            </div>
                            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
                                <li><a>Profile</a></li>
                                <li><a>Settings</a></li>
                                <li><a onClick={handleLogout} className="text-error">Logout</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Page Content */}
                <div className="w-full p-6 relative">
                    <Outlet />
                </div>

            </div>
            <div className="drawer-side">
                <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                <ul className="menu p-4 w-72 min-h-full bg-base-100 text-base-content border-r border-base-300">
                    <Link to={role === 'landlord' ? '/landlord/dashboard' : '/tenant/dashboard'} className="flex items-center gap-3 px-4 py-6 mb-4 hover:bg-base-200/50 rounded-xl transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-content font-bold text-xl shadow-lg">R</div>
                        <span className="text-2xl font-black tracking-tight">Rentify254</span>
                    </Link>

                    <div className="divider opacity-30 mt-0">Menu</div>

                    {links.map((link, idx) => (
                        <li key={idx}>
                            <Link to={link.path} className="flex gap-4 p-3 hover:bg-base-200">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={link.icon} />
                                </svg>
                                {link.title}
                            </Link>
                        </li>
                    ))}

                    <div className="mt-auto pt-6">
                        <div className="divider opacity-30"></div>
                        <li>
                            <a onClick={handleLogout} className="text-error flex gap-4 p-3 hover:bg-error/10">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Logout
                            </a>
                        </li>
                    </div>
                </ul>
            </div>
        </div>
    );
}
