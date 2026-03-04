import { useState, useEffect } from 'react';
import { getAllProperties, createInquiry } from '../../api';

export default function HomeProperties() {
    const [properties, setProperties] = useState([]);
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [inquiryLoading, setInquiryLoading] = useState(false);
    const [inquiryMessage, setInquiryMessage] = useState('I am interested in this property.');

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        try {
            const { data } = await getAllProperties();
            setProperties(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleInquiry = async () => {
        if (!selectedProperty) return;
        setInquiryLoading(true);
        try {
            await createInquiry({
                propertyId: selectedProperty._id,
                landlordId: selectedProperty.landlordId._id || selectedProperty.landlordId,
                message: inquiryMessage
            });
            alert(`✅ Inquiry sent for ${selectedProperty.title}! The landlord will contact you soon.`);
            setSelectedProperty(null);
        } catch (err) {
            alert('❌ Failed to send inquiry: ' + (err.response?.data?.message || err.message));
        } finally {
            setInquiryLoading(false);
        }
    };

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-4">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Find Your Next Home
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg">Browse available premium properties curated for you.</p>
                </div>
                <div className="badge badge-primary badge-outline p-4 font-bold">{properties.length} Vacant Units Found</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.map(property => (
                    <div key={property._id} className="group card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200 overflow-hidden rounded-3xl">
                        <figure className="h-64 relative overflow-hidden">
                            <img
                                src={property.images && property.images[0] ? property.images[0] : `https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80`}
                                alt="Property"
                                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-4 right-4 flex flex-col gap-2">
                                <div className={`badge ${property.availableRooms > 0 ? 'badge-success' : 'badge-error'} font-bold shadow-lg p-3 uppercase tracking-tighter`}>
                                    {property.availableRooms > 0 ? 'VACANT' : 'FULL'}
                                </div>
                                <div className="badge badge-neutral font-bold shadow-lg p-3 uppercase tracking-tighter">
                                    {property.availableRooms || 0} ROOMS LEFT
                                </div>
                            </div>
                            <div className="absolute bottom-4 left-4">
                                <div className="bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                                    🏠 {property.type}
                                </div>
                            </div>
                        </figure>
                        <div className="card-body p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="card-title text-xl font-bold truncate pr-2 uppercase tracking-tight" title={property.title}>{property.title}</h3>
                            </div>
                            <p className="text-sm text-base-content/60 mb-4 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {property.address}
                            </p>

                            <div className="divider opacity-10 my-1"></div>

                            <div className="flex justify-between items-center mt-2">
                                <div>
                                    <p className="text-2xl font-black text-primary">${property.price}<span className="text-xs text-base-content/50 font-normal ml-1">/mo</span></p>
                                </div>
                                <button
                                    onClick={() => setSelectedProperty(property)}
                                    className="btn btn-primary btn-sm rounded-xl px-4 shadow-lg shadow-primary/20 flex gap-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 00-2 2v8a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    Inquiry & Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {properties.length === 0 && (
                    <div className="col-span-full card bg-base-100/50 border border-dashed border-base-300 p-20 text-center rounded-3xl">
                        <div className="text-6xl mb-6 grayscale opacity-30">🏠</div>
                        <h3 className="text-2xl font-bold opacity-60">No vacant properties at the moment</h3>
                        <p className="max-w-xs mx-auto mt-2 opacity-50">Check back later or contact us for upcoming listings.</p>
                    </div>
                )}
            </div>

            {/* Property Detail Modal */}
            {selectedProperty && (
                <div className="modal modal-open backdrop-blur-sm p-4">
                    <div className="modal-box max-w-4xl p-0 overflow-y-auto max-h-[90vh] rounded-3xl relative">
                        <div className="relative h-72">
                            <img
                                src={selectedProperty.images && selectedProperty.images[0] ? selectedProperty.images[0] : `https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80`}
                                className="w-full h-full object-cover"
                                alt="Property"
                            />
                            <button onClick={() => setSelectedProperty(null)} className="btn btn-circle btn-sm absolute top-4 right-4 bg-black/50 border-0 text-white hover:bg-black">✕</button>
                        </div>
                        <div className="p-8">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                                <div>
                                    <div className="badge badge-primary mb-2 uppercase tracking-widest font-bold">
                                        {selectedProperty.availableRooms > 0 ? `${selectedProperty.availableRooms} ROOMS AVAILABLE` : 'FULLY OCCUPIED'}
                                    </div>
                                    <h2 className="text-4xl font-extrabold uppercase">{selectedProperty.title}</h2>
                                    <p className="text-lg opacity-60 flex items-center gap-1 mt-1">📍 {selectedProperty.address}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm opacity-50 uppercase font-black">Monthly Rent</p>
                                    <p className="text-5xl font-black text-primary">${selectedProperty.price}</p>
                                    <p className="text-xs opacity-60">per room/block</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-base-200 pt-8">
                                <div className="md:col-span-2">
                                    <h4 className="text-xl font-bold mb-3 uppercase tracking-tight">About this property</h4>
                                    <p className="text-lg leading-relaxed opacity-80">{selectedProperty.description || "Beautifully maintained property in a quiet neighborhood. Features modern finishes, spacious living areas, and excellent proximity to local amenities. Perfect for families or professionals looking for a high-quality living experience."}</p>

                                    <div className="mt-8">
                                        <h4 className="text-xl font-bold mb-4 uppercase tracking-tight">Key Features</h4>
                                        <div className="grid grid-cols-2 gap-3">
                                            {['Modern Kitchen', 'High-speed Internet', 'Secure Parking', 'Air Conditioning', 'Pet Friendly', 'Laundry Room'].map(tag => (
                                                <div key={tag} className="flex items-center gap-2 opacity-70">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    {tag}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-base-200 p-6 rounded-2xl flex flex-col justify-between">
                                    <div>
                                        <h4 className="font-bold mb-4 text-center">Interested?</h4>
                                        <div className="space-y-4">
                                            <div className="form-control">
                                                <label className="label py-1"><span className="label-text-alt opacity-60">Your Message (Optional)</span></label>
                                                <textarea
                                                    value={inquiryMessage}
                                                    onChange={e => setInquiryMessage(e.target.value)}
                                                    className="textarea textarea-bordered h-24 text-sm focus:border-primary transition-colors"
                                                    placeholder="I'd like to schedule a viewing..."
                                                ></textarea>
                                            </div>
                                            <div className="alert alert-info text-[10px] py-2 border-0 bg-primary/10 text-primary font-semibold">
                                                <span>Direct inquiry to the landlord</span>
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleInquiry}
                                        disabled={inquiryLoading}
                                        className={`btn btn-primary btn-block mt-6 h-14 text-lg shadow-xl ${inquiryLoading ? 'loading' : ''}`}
                                    >
                                        {inquiryLoading ? 'Sending...' : 'Send Inquiry Now'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
