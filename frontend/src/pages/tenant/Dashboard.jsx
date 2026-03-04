import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getLeases, getPayments, createPayment } from '../../api';

export default function Dashboard() {
    const [lease, setLease] = useState(null);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [leaseRes, paymentRes] = await Promise.all([getLeases(), getPayments()]);
            const activeLease = leaseRes.data.find(l => l.isActive);
            setLease(activeLease);
            setPayments(paymentRes.data);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handlePayRent = async () => {
        if (!lease) return;

        const confirmPay = window.confirm(`Confirm payment of $${lease.rentAmount} for this month?`);
        if (!confirmPay) return;

        try {
            setPaying(true);
            // Simulate processing for premium feel
            await new Promise(resolve => setTimeout(resolve, 1500));

            await createPayment({
                leaseId: lease._id,
                landlordId: lease.landlordId._id || lease.landlordId,
                amount: lease.rentAmount,
                method: 'Mobile Money',
                reference: 'RENT-' + Date.now().toString().slice(-6)
            });

            alert('✅ Payment successful! Your receipt has been generated.');
            fetchData();
        } catch (err) {
            alert('❌ Payment failed: ' + (err.response?.data?.message || err.message));
        } finally {
            setPaying(false);
        }
    };

    if (loading) return <div className="p-10 text-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    const user = JSON.parse(localStorage.getItem('userInfo'));

    return (
        <div className="space-y-8 animate-in fade-in duration-500">

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-6">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-success to-primary">
                        Welcome Back, {user?.firstName || 'Tenant'}!
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg">Manage your home, payments, and lease agreements in one place.</p>
                </div>
                {lease && (
                    <button
                        onClick={handlePayRent}
                        disabled={paying}
                        className={`btn btn-lg btn-primary shadow-2xl hover:scale-105 transition-all duration-300 ${paying ? 'loading' : ''}`}
                    >
                        {paying ? 'Processing...' : 'Pay Rent Now'}
                    </button>
                )}
            </div>

            {!lease ? (
                <div className="card bg-base-100 shadow-2xl border border-dashed border-primary/30 p-16 text-center rounded-3xl animate-in zoom-in-95 duration-700">
                    <div className="max-w-lg mx-auto text-center">
                        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                        </div>
                        <h3 className="text-4xl font-black mb-4 uppercase tracking-tighter">Looking for a Room?</h3>
                        <p className="text-base-content/70 text-lg leading-relaxed mb-8">
                            It looks like you don't have an active lease yet. Browse our exclusive listings and send an inquiry to your future landlord to get started!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/tenant/browse" className="btn btn-primary btn-lg px-10 shadow-xl shadow-primary/20">
                                Explore Available Properties
                            </Link>
                            <Link to="/tenant/inquiries" className="btn btn-ghost btn-lg px-10">
                                My Sent Inquiries
                            </Link>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Lease Summary Card */}
                    <div className="lg:col-span-1 card bg-gradient-to-br from-base-100 to-base-200 shadow-xl border border-base-200 overflow-hidden">
                        <div className="p-1 bg-primary"></div>
                        <div className="card-body">
                            <h3 className="card-title text-2xl font-bold mb-6 flex items-center justify-between">
                                Lease Info
                                <div className="badge badge-success">ACTIVE</div>
                            </h3>
                            <div className="space-y-6">
                                <div className="flex flex-col">
                                    <span className="text-xs uppercase font-bold text-base-content/50">Property</span>
                                    <span className="font-bold text-xl truncate">{lease.propertyId?.title || 'Home'}</span>
                                    <span className="text-sm opacity-70">{lease.propertyId?.address || 'Unknown Address'}</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex flex-col">
                                        <span className="text-xs uppercase font-bold text-base-content/50">Rent</span>
                                        <span className="font-extrabold text-2xl text-primary">Ksh.{lease.rentAmount}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs uppercase font-bold text-base-content/50">Frequency</span>
                                        <span className="font-semibold">{lease.paymentFrequency || 'Monthly'}</span>
                                    </div>
                                </div>

                                <div className="divider my-0"></div>

                                <div className="flex justify-between items-center text-sm">
                                    <span className="opacity-60">Starts</span>
                                    <span className="font-bold">{new Date(lease.startDate).toLocaleDateString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="opacity-60">Ends</span>
                                    <span className="font-bold">{new Date(lease.endDate).toLocaleDateString()}</span>
                                </div>

                                <button className="btn btn-outline btn-sm w-full mt-4">View Agreement</button>
                            </div>
                        </div>
                    </div>

                    {/* Payments History Card */}
                    <div className="lg:col-span-2 card bg-base-100 shadow-xl border border-base-200">
                        <div className="card-body p-0">
                            <div className="p-8 border-b border-base-200 flex justify-between items-center bg-base-100/50 backdrop-blur-md sticky top-0 z-10">
                                <div>
                                    <h3 className="card-title text-2xl font-bold">Recent Activities</h3>
                                    <p className="text-xs opacity-50">Last {payments.length} transactions</p>
                                </div>
                                <button className="btn btn-ghost btn-sm text-primary">View Full History</button>
                            </div>

                            <div className="overflow-x-auto p-4">
                                <table className="table table-lg">
                                    <thead>
                                        <tr className="text-base-content/50">
                                            <th>Reference</th>
                                            <th>Date</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.length > 0 ? (
                                            payments.slice(0, 5).map((payment, i) => (
                                                <tr key={i} className="hover:bg-base-200/50 transition-colors">
                                                    <td className="font-mono text-xs font-bold text-primary">{payment.reference || payment._id.slice(-8).toUpperCase()}</td>
                                                    <td className="text-sm">{new Date(payment.date).toLocaleDateString()}</td>
                                                    <td className="font-bold text-lg">${payment.amount}</td>
                                                    <td>
                                                        <div className={`badge badge-sm gap-1 ${payment.status === 'Paid' ? 'badge-success' : 'badge-warning'} font-bold`}>
                                                            {payment.status}
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="4" className="text-center py-12 opacity-50 italic">
                                                    No payments found. Your first payment will appear here.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
}
