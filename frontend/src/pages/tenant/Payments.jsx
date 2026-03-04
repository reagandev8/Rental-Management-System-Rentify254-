import { useState, useEffect } from 'react';
import { getPayments, getLeases, createPayment } from '../../api';

export default function Payments() {
    const [payments, setPayments] = useState([]);
    const [lease, setLease] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paying, setPaying] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [payRes, leaseRes] = await Promise.all([getPayments(), getLeases()]);
            setPayments(payRes.data);
            setLease(leaseRes.data.find(l => l.isActive));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePayRent = async () => {
        if (!lease) return;

        const confirmPay = window.confirm(`Confirm payment of $${lease.rentAmount}?`);
        if (!confirmPay) return;

        try {
            setPaying(true);
            await new Promise(r => setTimeout(r, 1500)); // Premium feel delay
            await createPayment({
                leaseId: lease._id,
                landlordId: lease.landlordId._id || lease.landlordId,
                amount: lease.rentAmount,
                method: 'Mobile Money',
                reference: 'PAY-' + Date.now().toString().slice(-6)
            });
            alert('✅ Payment successful!');
            fetchData();
        } catch (err) {
            alert('❌ Payment failed');
        } finally {
            setPaying(false);
        }
    };

    if (loading) return <div className="p-10 text-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-6">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-success to-primary">
                        Payment History
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg">Track your rent payments and download receipts.</p>
                </div>
                {lease && (
                    <button
                        onClick={handlePayRent}
                        disabled={paying}
                        className={`btn btn-lg btn-primary shadow-2xl hover:scale-105 transition-all ${paying ? 'loading' : ''}`}
                    >
                        {paying ? 'Processing...' : 'Make a Payment'}
                    </button>
                )}
            </div>

            {!lease ? (
                <div className="card bg-base-100 shadow-2xl border border-dashed border-base-300 p-20 text-center rounded-3xl">
                    <div className="text-6xl mb-4 grayscale">🧾</div>
                    <h3 className="text-2xl font-bold opacity-60">Locked: No Active Lease</h3>
                    <p className="opacity-50 mt-2">Payment history will appear here once your landlord assigns you to a property.</p>
                </div>
            ) : (
                <div className="card bg-base-100 shadow-xl border border-base-200 overflow-hidden rounded-3xl">
                    <div className="card-body p-0">
                        <div className="overflow-x-auto">
                            <table className="table table-lg w-full">
                                <thead className="bg-base-200/50">
                                    <tr className="text-base-content/60">
                                        <th className="font-bold">Transaction Ref</th>
                                        <th className="font-bold">Amount</th>
                                        <th className="font-bold">Date</th>
                                        <th className="font-bold">Method</th>
                                        <th className="font-bold">Status</th>
                                        <th className="font-bold">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {payments.map(payment => (
                                        <tr key={payment._id} className="hover:bg-base-200/30 transition-colors">
                                            <td className="font-mono text-xs font-bold text-primary italic">
                                                {payment.reference || payment._id.slice(-8).toUpperCase()}
                                            </td>
                                            <td className="font-black text-xl text-success">${payment.amount}</td>
                                            <td className="opacity-70">{new Date(payment.date).toLocaleDateString()}</td>
                                            <td>
                                                <div className="badge badge-outline badge-sm font-bold uppercase tracking-widest">{payment.method}</div>
                                            </td>
                                            <td>
                                                <div className={`badge ${payment.status === 'Paid' ? 'badge-success' : 'badge-warning'} badge-sm font-bold`}>
                                                    {payment.status}
                                                </div>
                                            </td>
                                            <td>
                                                <button className="btn btn-sm btn-ghost text-primary hover:bg-primary/10" onClick={() => window.print()}>
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                    </svg>
                                                    Receipt
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {payments.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="text-center py-20 opacity-40 italic text-lg">
                                                No payment history found. Start by making your first rent payment.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
