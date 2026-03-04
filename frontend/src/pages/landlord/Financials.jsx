import { useState, useEffect } from 'react';
import { getPayments } from '../../api';

export default function Financials() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        try {
            const { data } = await getPayments();
            setPayments(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const totalReceived = payments.reduce((acc, curr) => acc + (curr.amount || 0), 0);
    const avgPayment = payments.length > 0 ? (totalReceived / payments.length).toFixed(2) : 0;

    if (loading) return <div className="p-10 text-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-6">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-success to-primary">
                        Financial Tracking
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg">Monitor your rental income and transaction history in real-time.</p>
                </div>
                <button className="btn btn-lg btn-primary shadow-2xl hover:scale-105 transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="stats shadow-xl border border-base-200 rounded-3xl">
                    <div className="stat">
                        <div className="stat-figure text-success">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                        <div className="stat-title uppercase font-bold text-xs opacity-50">Total Received</div>
                        <div className="stat-value text-success">Ksh.{totalReceived.toLocaleString()}</div>
                        <div className="stat-desc font-medium">All time collections</div>
                    </div>
                </div>
                <div className="stats shadow-xl border border-base-200 rounded-3xl">
                    <div className="stat">
                        <div className="stat-figure text-info">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m12 12a2 2 0 100-4m0 4a2 2 0 110-4m-6 0a2 2 0 100-4m0 4a2 2 0 110-4m-6 0a2 2 0 100-4m0 4a2 2 0 110-4m12 0a2 2 0 100-4m0 4a2 2 0 110-4"></path></svg>
                        </div>
                        <div className="stat-title uppercase font-bold text-xs opacity-50">Avg. Payment</div>
                        <div className="stat-value text-info">Ksh.{avgPayment}</div>
                        <div className="stat-desc font-medium">Per transaction</div>
                    </div>
                </div>
                <div className="stats shadow-xl border border-base-200 rounded-3xl">
                    <div className="stat">
                        <div className="stat-figure text-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
                        </div>
                        <div className="stat-title uppercase font-bold text-xs opacity-50">Transactions</div>
                        <div className="stat-value text-primary">{payments.length}</div>
                        <div className="stat-desc font-medium">Successful payments</div>
                    </div>
                </div>
            </div>

            <div className="card bg-base-100 shadow-2xl border border-base-200 overflow-hidden rounded-3xl">
                <div className="card-body p-0">
                    <div className="p-6 border-b border-base-200 bg-base-200/20">
                        <h3 className="text-xl font-bold uppercase tracking-tight">Transaction History</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="table table-lg w-full table-zebra">
                            <thead className="bg-base-200/50">
                                <tr className="text-base-content/60">
                                    <th className="font-bold">Reference</th>
                                    <th className="font-bold">Tenant</th>
                                    <th className="font-bold">Amount</th>
                                    <th className="font-bold">Date</th>
                                    <th className="font-bold">Method</th>
                                    <th className="font-bold">Status</th>
                                    <th className="font-bold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {payments.map(payment => (
                                    <tr key={payment._id} className="hover:bg-base-200/30 transition-colors">
                                        <td className="font-mono text-xs font-bold text-primary italic">
                                            {payment.reference || payment._id.slice(-8).toUpperCase()}
                                        </td>
                                        <td>
                                            <div className="font-bold">{payment.tenantId?.firstName} {payment.tenantId?.lastName}</div>
                                            <div className="text-[10px] opacity-40">Verified Tenant</div>
                                        </td>
                                        <td className="font-black text-xl text-success">${payment.amount}</td>
                                        <td className="opacity-70 font-medium">{new Date(payment.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                                        <td>
                                            <div className="badge badge-outline badge-md p-3 font-bold uppercase tracking-widest text-[10px]">{payment.method}</div>
                                        </td>
                                        <td>
                                            <div className="badge badge-success badge-sm font-bold shadow-sm shadow-success/20">
                                                {payment.status}
                                            </div>
                                        </td>
                                        <td className="text-right">
                                            <button className="btn btn-sm btn-ghost text-primary hover:bg-primary/10" onClick={() => window.print()}>
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {payments.length === 0 && (
                                    <tr>
                                        <td colSpan="7" className="text-center py-24 opacity-40 italic text-xl">
                                            No financial records found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
