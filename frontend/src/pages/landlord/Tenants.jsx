import { useState, useEffect } from 'react';
import { getTenants, getProperties, createLease, terminateLease } from '../../api';

export default function Tenants() {
    const [tenants, setTenants] = useState([]);
    const [allPotentialTenants, setAllPotentialTenants] = useState([]);
    const [properties, setProperties] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        tenantId: '',
        propertyId: '',
        startDate: '',
        endDate: '',
        rentAmount: '',
        depositAmount: '',
        paymentFrequency: 'Monthly'
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [tenRes, allTenRes, propRes] = await Promise.all([
                getTenants(),
                getTenants(true),
                getProperties()
            ]);
            setTenants(tenRes.data);
            setAllPotentialTenants(allTenRes.data);
            setProperties(propRes.data.filter(p => p.status === 'Vacant' || p.status === 'Listed' || p.availableRooms > 0));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createLease(formData);
            setIsModalOpen(false);
            setFormData({
                tenantId: '', propertyId: '', startDate: '', endDate: '',
                rentAmount: '', depositAmount: '', paymentFrequency: 'Monthly'
            });
            fetchData();
            alert('✅ Success: Lease created and tenant assigned!');
        } catch (err) {
            alert('❌ Error: ' + (err.response?.data?.message || err.message));
        }
    };

    const handleRemove = async (leaseId) => {
        if (!leaseId) return;
        if (window.confirm('Are you sure you want to remove this tenant and terminate the lease?')) {
            try {
                await terminateLease(leaseId);
                fetchData();
                alert('✅ Tenant removed successfully');
            } catch (err) {
                alert('❌ Error: ' + (err.response?.data?.message || err.message));
            }
        }
    };

    if (loading) return <div className="p-10 text-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-6">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Tenant Relations
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg">Manage your active community and onboard new residents.</p>
                </div>
                <button onClick={() => setIsModalOpen(true)} className="btn btn-lg btn-primary shadow-2xl hover:scale-105 transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    Assign Tenant
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="flex flex-col gap-8">
                    <div className="stats stats-vertical shadow-xl border border-base-200 rounded-3xl w-full">
                        <div className="stat p-8">
                            <div className="stat-title uppercase font-black text-xs opacity-40">Active Tenants</div>
                            <div className="stat-value text-primary mt-1">{tenants.length}</div>
                            <div className="stat-desc font-medium mt-1">Currently residing</div>
                        </div>
                        <div className="stat p-8 border-t border-base-200">
                            <div className="stat-title uppercase font-black text-xs opacity-40">Potential Leads</div>
                            <div className="stat-value text-secondary mt-1">{allPotentialTenants.length}</div>
                            <div className="stat-desc font-medium mt-1">Registered applicants</div>
                        </div>
                        <div className="stat p-8 border-t border-base-200">
                            <div className="stat-title uppercase font-black text-xs opacity-40">Available Rooms</div>
                            <div className="stat-value text-success mt-1">{properties.length}</div>
                            <div className="stat-desc font-medium mt-1">Ready for move-in</div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 card bg-base-100 shadow-xl border border-base-200 overflow-hidden rounded-3xl">
                    <div className="card-body p-0">
                        <div className="p-6 border-b border-base-200 bg-base-200/20">
                            <h3 className="card-title text-xl font-bold uppercase tracking-tight">Active Residents</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="table table-lg w-full">
                                <thead className="bg-base-200/50">
                                    <tr className="text-base-content/60">
                                        <th className="font-bold">Resident</th>
                                        <th className="font-bold">Property</th>
                                        <th className="font-bold">Rent</th>
                                        <th className="font-bold text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tenants.map(tenant => (
                                        <tr key={tenant._id} className="hover:bg-base-200/30 transition-colors">
                                            <td>
                                                <div className="flex items-center space-x-3">
                                                    <div className="avatar placeholder">
                                                        <div className="bg-primary text-primary-content rounded-full w-10 ring ring-primary/20 ring-offset-2">
                                                            <span className="font-bold">{tenant.firstName?.[0]}{tenant.lastName?.[0]}</span>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <div className="font-black text-sm">{tenant.firstName} {tenant.lastName}</div>
                                                        <div className="text-[10px] opacity-40 italic">{tenant.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="font-bold text-sm">{tenant.propertyId?.title || 'Assigning...'}</div>
                                                <div className="text-[10px] opacity-40">{tenant.propertyId?.address}</div>
                                            </td>
                                            <td className="font-black text-primary text-lg">Ksh.{tenant.leaseStart ? tenant.rentAmount : '-'}</td>
                                            <td className="text-center">
                                                <button
                                                    onClick={() => handleRemove(tenant.leaseId)}
                                                    className="btn btn-error btn-xs font-bold text-white hover:scale-105 transition-all shadow-md shadow-error/20 rounded-lg px-3"
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {tenants.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="text-center py-20 opacity-30 italic text-xl">No active tenants.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <div className="modal modal-open backdrop-blur-sm p-4">
                    <div className="modal-box max-w-3xl p-0 overflow-y-auto max-h-[90vh] rounded-3xl relative">
                        <div className="bg-secondary p-8 text-secondary-content">
                            <h3 className="font-black text-3xl uppercase tracking-tighter">Lease Setup</h3>
                            <p className="opacity-70 text-sm mt-1">Generate a new occupation agreement and assign a room.</p>
                        </div>
                        <form onSubmit={handleSubmit} className="p-10 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-black uppercase text-xs opacity-60">Tenant Profile</span></label>
                                    <select required value={formData.tenantId} onChange={e => setFormData({ ...formData, tenantId: e.target.value })} className="select select-bordered focus:border-secondary">
                                        <option value="">Search potential tenants...</option>
                                        {allPotentialTenants.map(t => (
                                            <option key={t._id} value={t._id}>{t.firstName} {t.lastName} ({t.email})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-black uppercase text-xs opacity-60">Reserved Property</span></label>
                                    <select required value={formData.propertyId} onChange={e => setFormData({ ...formData, propertyId: e.target.value })} className="select select-bordered text-success font-bold focus:border-secondary">
                                        <option value="">Choose a vacant listing...</option>
                                        {properties.map(p => (
                                            <option key={p._id} value={p._id}>{p.title} - ${p.price}/mo ({p.availableRooms || p.totalRooms || 1} left)</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-base-200/50 rounded-2xl border border-base-300 border-dashed">
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-black uppercase text-xs opacity-60">Move-in Date</span></label>
                                    <input required type="date" value={formData.startDate} onChange={e => setFormData({ ...formData, startDate: e.target.value })} className="input input-bordered focus:border-secondary" />
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-black uppercase text-xs opacity-60">Contract Expiry</span></label>
                                    <input required type="date" value={formData.endDate} onChange={e => setFormData({ ...formData, endDate: e.target.value })} className="input input-bordered focus:border-secondary" />
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-black uppercase text-xs opacity-60">Agreed Rent ($)</span></label>
                                    <input required type="number" value={formData.rentAmount} onChange={e => setFormData({ ...formData, rentAmount: e.target.value })} className="input input-bordered focus:border-secondary font-black text-lg" placeholder="1200" />
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-black uppercase text-xs opacity-60">Security Deposit ($)</span></label>
                                    <input required type="number" value={formData.depositAmount} onChange={e => setFormData({ ...formData, depositAmount: e.target.value })} className="input input-bordered focus:border-secondary font-black text-lg" placeholder="500" />
                                </div>
                            </div>

                            <div className="modal-action gap-3">
                                <button type="button" className="btn btn-ghost px-8" onClick={() => setIsModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn btn-secondary px-12 shadow-xl shadow-secondary/20">Authorize Move-in</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
