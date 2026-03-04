import { useState, useEffect } from 'react';
import { getInquiries, updateInquiryStatus, deleteInquiry } from '../../api';

export default function Inquiries() {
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

    const handleMarkAsRead = async (id) => {
        try {
            await updateInquiryStatus(id, 'Read');
            fetchInquiries();
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this inquiry?')) {
            try {
                await deleteInquiry(id);
                fetchInquiries();
            } catch (err) {
                alert('Failed to delete inquiry');
            }
        }
    };

    if (loading) return <div className="p-10 text-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    const newInquiries = inquiries.filter(i => i.status === 'New').length;

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-6 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-6">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Property Inbox
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg italic opacity-80">Track and respond to inquiries from prospective residents across your portfolio.</p>
                </div>
                <div className="flex items-center gap-4">
                    {newInquiries > 0 && (
                        <div className="badge badge-primary badge-lg p-6 font-black uppercase tracking-widest text-[10px] animate-pulse">
                            {newInquiries} UNREAD
                        </div>
                    )}
                    <button onClick={fetchInquiries} className="btn btn-circle btn-ghost">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {inquiries.map(inquiry => (
                    <div key={inquiry._id} className={`group card bg-base-100 shadow-xl border-2 transition-all duration-300 hover:scale-[1.01] ${inquiry.status === 'New' ? 'border-primary shadow-primary/10 bg-primary/5' : 'border-base-200'}`}>
                        <div className="card-body p-8">
                            <div className="flex flex-col xl:flex-row justify-between items-start gap-8">
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="avatar placeholder rounded">
                                            <div className="bg-primary text-primary-content rounded-2xl w-14 ring ring-primary/20 ring-offset-2">
                                                <span className="font-black text-xl">{inquiry.tenantId?.firstName?.[0]}{inquiry.tenantId?.lastName?.[0]}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-extrabold text-2xl uppercase tracking-tighter">{inquiry.tenantId?.firstName} {inquiry.tenantId?.lastName}</h4>
                                            <div className="flex gap-2 items-center opacity-60 text-xs font-medium uppercase tracking-widest italic">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                                {inquiry.tenantId?.email}
                                            </div>
                                        </div>
                                        {inquiry.status === 'New' && (
                                            <div className="badge badge-primary font-black animate-bounce shadow-lg shadow-primary/20">NEW</div>
                                        )}
                                    </div>

                                    <div className="relative">
                                        <div className="absolute -left-3 top-0 bottom-0 w-1 bg-primary rounded-full opacity-20 group-hover:opacity-100 transition-opacity"></div>
                                        <div className="bg-base-200/50 p-6 rounded-3xl backdrop-blur-sm border border-base-300 border-dashed">
                                            <p className="text-lg leading-relaxed font-serif opacity-90 italic">"{inquiry.message}"</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-4 items-center">
                                        <div className="badge badge-lg badge-neutral p-4 font-bold border-none shadow-sm flex gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                            </svg>
                                            {inquiry.propertyId?.title}
                                        </div>
                                        <div className="text-[10px] opacity-40 uppercase font-black tracking-widest flex items-center gap-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Received {new Date(inquiry.createdAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-3 shrink-0">
                                    <div className="flex flex-col gap-2 w-full md:w-auto">
                                        <a href={`mailto:${inquiry.tenantId?.email}?subject=Inquiry for ${inquiry.propertyId?.title}`} className="btn btn-primary px-8 shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                                            Compose Reply
                                        </a>
                                        {inquiry.status === 'New' ? (
                                            <button onClick={() => handleMarkAsRead(inquiry._id)} className="btn btn-ghost hover:bg-primary/10 text-primary">
                                                Mark as Read
                                            </button>
                                        ) : (
                                            <div className="btn btn-disabled btn-sm bg-base-300 opacity-50">Viewed</div>
                                        )}
                                        <button onClick={() => handleDelete(inquiry._id)} className="btn btn-ghost hover:bg-error/10 text-error btn-sm mt-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {inquiries.length === 0 && (
                    <div className="text-center py-32 bg-base-100 rounded-[3rem] border-2 border-dashed border-base-300 shadow-inner">
                        <div className="text-8xl mb-6 opacity-10 animate-pulse grayscale">📩</div>
                        <h3 className="text-3xl font-black uppercase opacity-20 tracking-tighter">Your Inbox is Empty</h3>
                        <p className="opacity-15 font-serif italic text-xl mt-2 px-10">When people fall in love with your properties, their letters will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
