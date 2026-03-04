import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getInquiries } from '../../api';

export default function MyInquiries() {
    const [inquiries, setInquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchInquiries();
    }, []);

    const fetchInquiries = async () => {
        try {
            const { data } = await getInquiries();
            setInquiries(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-10 text-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-6 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-6">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        My Sent Inquiries
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg italic opacity-80">Track the status of your property inquiries and follow up with landlords.</p>
                </div>
                <div className="badge badge-lg badge-neutral p-6 font-bold uppercase tracking-widest text-[10px]">
                    {inquiries.length} SENT REQUESTS
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {inquiries.map(inquiry => (
                    <div key={inquiry._id} className="card bg-base-100 shadow-xl border border-base-200 overflow-hidden hover:scale-[1.01] transition-transform duration-300">
                        <div className="flex flex-col md:flex-row">
                            <div className="md:w-64 h-48 md:h-auto bg-base-200 shrink-0 relative">
                                <img
                                    src={inquiry.propertyId?.images?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'}
                                    className="w-full h-full object-cover"
                                    alt="Property"
                                />
                                <div className="absolute top-2 left-2">
                                    <div className={`badge ${inquiry.status === 'New' ? 'badge-primary' : 'badge-success'} font-bold shadow-lg uppercase text-[10px]`}>
                                        {inquiry.status === 'New' ? 'SENT' : 'VIEWED'}
                                    </div>
                                </div>
                            </div>
                            <div className="card-body p-8">
                                <div className="flex flex-col xl:flex-row justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-black uppercase tracking-tighter mb-1">{inquiry.propertyId?.title}</h3>
                                        <p className="text-sm opacity-50 flex items-center gap-1 mb-4">📍 {inquiry.propertyId?.address}</p>

                                        <div className="bg-base-200/50 p-5 rounded-2xl border-l-4 border-primary">
                                            <p className="text-sm italic opacity-80 leading-relaxed font-serif">"{inquiry.message}"</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-2 text-right">
                                        <div className="text-xs opacity-40 font-black uppercase tracking-widest leading-none">To Landlord</div>
                                        <div className="font-bold text-lg">{inquiry.landlordId?.firstName} {inquiry.landlordId?.lastName}</div>
                                        <div className="badge badge-outline text-[10px] opacity-60 italic">{inquiry.landlordId?.email}</div>

                                        <div className="mt-4 text-[10px] opacity-40 font-black uppercase tracking-widest">
                                            Sent {new Date(inquiry.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {inquiries.length === 0 && (
                    <div className="text-center py-32 bg-base-100 rounded-[3rem] border-2 border-dashed border-base-300 shadow-inner">
                        <div className="text-8xl mb-6 opacity-10">📪</div>
                        <h3 className="text-3xl font-black uppercase opacity-20 tracking-tighter">No inquiries sent yet</h3>
                        <p className="opacity-15 font-serif italic text-xl mt-2 px-10 max-w-md mx-auto">Found a property you like? Send an inquiry and it will show up here for you to track.</p>
                        <Link to="/tenant/browse" className="btn btn-primary btn-outline mt-8 px-10 rounded-full">Explore Listings</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
