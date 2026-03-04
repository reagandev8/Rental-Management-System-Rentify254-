import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProperties, getTenants, getPayments, getInquiries } from '../../api';

export default function Dashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({
        totalProperties: 0,
        activeTenants: 0,
        monthlyRevenue: 0,
        newInquiries: 0
    });
    const [recentActivities, setRecentActivities] = useState([]);
    const [recentProperties, setRecentProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [propRes, tenRes, payRes, inqRes] = await Promise.all([
                getProperties(),
                getTenants(),
                getPayments(),
                getInquiries()
            ]);

            const properties = propRes.data;
            const tenants = tenRes.data;
            const payments = payRes.data;
            const inquiries = inqRes.data;

            // Calculate total revenue
            const totalRevenue = payments.reduce((acc, curr) => acc + (curr.amount || 0), 0);

            // New Inquiries count
            const newInqCount = inquiries.filter(i => i.status === 'New').length;

            setStats({
                totalProperties: properties.length,
                activeTenants: tenants.length,
                monthlyRevenue: totalRevenue,
                newInquiries: newInqCount
            });

            setRecentProperties(properties.slice(0, 5));

            // Merge activities
            const activities = [
                ...payments.map(p => ({
                    id: p._id,
                    action: 'Rent Paid',
                    detail: `${p.tenantId?.firstName || 'Tenant'} paid $${p.amount}`,
                    time: p.date,
                    type: 'success'
                })),
                ...inquiries.map(i => ({
                    id: i._id,
                    action: 'New Inquiry',
                    detail: `Interest in ${i.propertyId?.title || 'Property'}`,
                    time: i.createdAt,
                    type: 'primary'
                }))
            ].sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 5);

            setRecentActivities(activities);

        } catch (err) {
            console.error('Failed to fetch dashboard data:', err);
        } finally {
            setLoading(false);
        }
    };

    const dashboardStats = [
        { title: 'Total Properties', value: stats.totalProperties, icon: '🏢', color: 'text-primary' },
        { title: 'Active Tenants', value: stats.activeTenants, icon: '👥', color: 'text-secondary' },
        { title: 'Total Revenue', value: `Ksh.${stats.monthlyRevenue.toLocaleString()}`, icon: '💰', color: 'text-success' },
        { title: 'New Inquiries', value: stats.newInquiries, icon: '📧', color: 'text-warning' },
    ];

    if (loading) return <div className="p-10 text-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-4">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Landlord Insights
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg font-medium">Real-time overview of your rental portfolio performance.</p>
                </div>
                <button onClick={() => navigate('/landlord/properties')} className="btn btn-primary px-8 shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Property
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {dashboardStats.map((stat, idx) => (
                    <div key={idx} className="card bg-base-100 shadow-lg border border-base-200 overflow-hidden group hover:border-primary/50 transition-colors">
                        <div className="card-body p-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xs uppercase font-black text-base-content/40 tracking-widest">{stat.title}</h3>
                                    <div className={`text-3xl font-black mt-2 ${stat.color}`}>{stat.value}</div>
                                </div>
                                <div className="text-4xl bg-base-200/50 w-14 h-14 rounded-2xl flex items-center justify-center grayscale group-hover:grayscale-0 transition-all">{stat.icon}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 card bg-base-100 shadow-xl border border-base-200 rounded-3xl overflow-hidden">
                    <div className="card-body p-0">
                        <div className="p-6 border-b border-base-200 flex justify-between items-center">
                            <h3 className="card-title text-xl font-bold uppercase tracking-tight">Recent Properties</h3>
                            <button onClick={() => navigate('/landlord/properties')} className="btn btn-xs btn-ghost text-primary uppercase">View Map</button>
                        </div>
                        <div className="overflow-x-auto p-2">
                            <table className="table table-zebra table-lg w-full">
                                <thead>
                                    <tr className="text-base-content/60">
                                        <th>Property</th>
                                        <th>Status</th>
                                        <th className="text-right">Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentProperties.map(prop => (
                                        <tr key={prop._id} className="hover">
                                            <td className="font-bold">
                                                <div className="text-sm">{prop.title}</div>
                                                <div className="text-[10px] opacity-40 font-normal">{prop.address}</div>
                                            </td>
                                            <td>
                                                <div className={`badge badge-sm font-bold ${prop.status === 'Occupied' ? 'badge-success' : 'badge-warning'}`}>
                                                    {prop.status}
                                                </div>
                                            </td>
                                            <td className="text-right font-black text-primary">Ksh.{prop.price}</td>
                                        </tr>
                                    ))}
                                    {recentProperties.length === 0 && (
                                        <tr>
                                            <td colSpan="3" className="text-center py-10 opacity-30 italic">No properties listed yet.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="card bg-base-100 shadow-xl border border-base-200 rounded-3xl overflow-hidden">
                    <div className="card-body p-0">
                        <div className="p-6 border-b border-base-200">
                            <h3 className="card-title text-xl font-bold uppercase tracking-tight">Latest Activities</h3>
                        </div>
                        <div className="p-2">
                            <ul className="space-y-1">
                                {recentActivities.map((activity) => (
                                    <li key={activity.id} className="p-4 hover:bg-base-200 transition-colors rounded-2xl flex gap-4 items-start">
                                        <div className={`w-2 h-2 mt-2 rounded-full shrink-0 ${activity.type === 'success' ? 'bg-success shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-primary shadow-[0_0_8px_rgba(37,99,235,0.6)]'}`}></div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-sm truncate">{activity.action}</h4>
                                            <p className="text-xs text-base-content/60 mt-1 truncate">{activity.detail}</p>
                                            <span className="text-[10px] uppercase font-black opacity-30 block mt-2">{new Date(activity.time).toLocaleString()}</span>
                                        </div>
                                    </li>
                                ))}
                                {recentActivities.length === 0 && (
                                    <div className="py-20 text-center opacity-30 italic">No activity yet.</div>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
