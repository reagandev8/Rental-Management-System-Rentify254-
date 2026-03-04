import { useState, useEffect } from 'react';
import { getProperties, createProperty, updateProperty, deleteProperty, uploadPropertyImage } from '../../api';

export default function Properties() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editId, setEditId] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [formData, setFormData] = useState({
        title: '', description: '', address: '', price: '', type: 'Rental', status: 'Vacant', images: [''], totalRooms: 1
    });

    const resetForm = () => {
        setFormData({ title: '', description: '', address: '', price: '', type: 'Rental', status: 'Vacant', images: [''], totalRooms: 1 });
        setEditId(null);
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        try {
            setLoading(true);
            const { data } = await getProperties();
            setProperties(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await updateProperty(editId, formData);
            } else {
                await createProperty(formData);
            }
            setIsModalOpen(false);
            resetForm();
            fetchProperties();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (property) => {
        setFormData({
            title: property.title,
            description: property.description,
            address: property.address,
            price: property.price,
            type: property.type,
            status: property.status,
            images: property.images && property.images.length > 0 ? property.images : [''],
            totalRooms: property.totalRooms || 1,
            availableRooms: property.availableRooms !== undefined ? property.availableRooms : property.totalRooms || 1
        });
        setEditId(property._id);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this property?')) {
            try {
                await deleteProperty(id);
                fetchProperties();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const uploadData = new FormData();
        uploadData.append('image', file);

        try {
            setUploading(true);
            const { data } = await uploadPropertyImage(uploadData);
            setFormData({ ...formData, images: [data.imageUrl] });
            setUploading(false);
        } catch (err) {
            console.error('Upload failed:', err);
            setUploading(false);
        }
    };

    if (loading) return <div className="p-10 text-center"><span className="loading loading-spinner loading-lg text-primary"></span></div>;

    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200 gap-4">
                <div>
                    <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Property Portfolio
                    </h2>
                    <p className="text-base-content/60 mt-2 text-lg">Manage your rental units and sales listings with real-time updates.</p>
                </div>
                <button onClick={() => { resetForm(); setIsModalOpen(true); }} className="btn btn-primary btn-lg shadow-2xl hover:scale-105 transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Listing
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.map(property => (
                    <div key={property._id} className="group card bg-base-130 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-200 overflow-hidden rounded-3xl">
                        <figure className="h-64 relative overflow-hidden">
                            <img
                                src={property.images && property.images[0] ? property.images[0] : `https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80`}
                                alt="Property"
                                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-4 right-4 flex gap-2">
                                <div className={`badge ${property.status === 'Vacancy' || property.status === 'Vacant' ? 'badge-warning' : 'badge-success'} font-bold shadow-lg p-3 uppercase tracking-tighter`}>
                                    {property.status}
                                </div>
                                <div className="badge badge-neutral font-bold shadow-lg p-3 uppercase tracking-tighter">{property.type}</div>
                            </div>
                        </figure>
                        <div className="card-body p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="card-title text-xl font-bold truncate pr-1" title={property.title}>{property.title}</h3>
                            </div>
                            <p className="text-sm text-base-content/60 mb-4 flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                {property.address}
                            </p>

                            <div className="flex gap-2 mb-4">
                                <div className="badge badge-outline badge-primary">Rooms: {property.totalRooms || 1}</div>
                                <div className="badge badge-outline badge-secondary">Available: {property.availableRooms !== undefined ? property.availableRooms : property.totalRooms || 1}</div>
                            </div>

                            <div className="divider opacity-10 my-1"></div>

                            <div className="flex justify-between items-center mt-2">
                                <div>
                                    <p className="text-2xl font-black text-primary">Ksh.{property.price}<span className="text-xs text-base-content/80 font-normal ml-1">/month</span></p>
                                </div>
                                <div className="flex gap-1">
                                    <button onClick={() => handleEdit(property)} className="btn btn-square btn-sm btn-ghost text-primary hover:bg-primary/10">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button onClick={() => handleDelete(property._id)} className="btn btn-square btn-sm btn-ghost text-error hover:bg-error/10">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="modal modal-open backdrop-blur-sm p-4">
                    <div className="modal-box max-w-2xl p-0 overflow-y-auto max-h-[90vh] rounded-3xl relative">
                        <div className="bg-primary p-6 text-primary-content">
                            <h3 className="font-extrabold text-2xl uppercase tracking-tight">{editId ? 'Edit Property' : 'Add New Property'}</h3>
                            <p className="opacity-80 text-sm italic">Capture and showcase the best features of your property.</p>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-bold">Property Title</span></label>
                                    <input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} type="text" placeholder="e.g. Oceanview Luxury Apartment" className="input input-bordered focus:border-primary" />
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-bold">Address</span></label>
                                    <input required value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} type="text" placeholder="e.g. 123 Sunset Blvd, CA" className="input input-bordered focus:border-primary" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-bold">Monthly Rent ($)</span></label>
                                    <input required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} type="number" className="input input-bordered focus:border-primary" />
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-bold">Listing Category</span></label>
                                    <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} className="select select-bordered focus:border-primary">
                                        <option value="Rental">Rental Property</option>
                                        <option value="Sale">For Sale</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-bold">Total Rooms</span></label>
                                    <input required value={formData.totalRooms} onChange={e => setFormData({ ...formData, totalRooms: e.target.value })} type="number" min="1" className="input input-bordered focus:border-primary" />
                                </div>
                                <div className="form-control">
                                    <label className="label"><span className="label-text font-bold">Available Rooms</span></label>
                                    <input required value={formData.availableRooms || formData.totalRooms} onChange={e => setFormData({ ...formData, availableRooms: e.target.value })} type="number" min="0" max={formData.totalRooms} className="input input-bordered focus:border-primary" />
                                </div>
                            </div>

                            <div className="form-control">
                                <label className="label"><span className="label-text font-bold">Current Listing Status</span></label>
                                <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })} className="select select-bordered focus:border-primary w-full">
                                    <option value="Vacant">Vacant (All rooms available)</option>
                                    <option value="Listed">Listed (Partially occupied)</option>
                                    <option value="Occupied">Occupied (No rooms left)</option>
                                </select>
                            </div>

                            <div className="form-control">
                                <label className="label"><span className="label-text font-bold">Detailed Description</span></label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="textarea textarea-bordered h-24 focus:border-primary"
                                    placeholder="Highlight the spacing, amenities, and neighborhood perks..."
                                ></textarea>
                            </div>

                            <div className="bg-base-200 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-center">
                                <div className="flex-1 w-full">
                                    <label className="label"><span className="label-text font-bold text-primary italic">Property Showcase Image</span></label>
                                    <input
                                        type="file"
                                        onChange={handleFileUpload}
                                        className="file-input file-input-bordered file-input-primary w-full shadow-sm"
                                        accept="image/*"
                                    />
                                    {uploading && <div className="mt-2 flex items-center gap-2 text-xs text-info font-bold"><span className="loading loading-spinner loading-xs"></span> PROCESSING IMAGE...</div>}
                                </div>
                                <div className="w-24 h-24 rounded-xl border-2 border-dashed border-base-300 overflow-hidden shrink-0 flex items-center justify-center bg-base-100">
                                    {formData.images[0] ? (
                                        <img src={formData.images[0]} className="w-full h-full object-cover" alt="Preview" />
                                    ) : (
                                        <span className="text-2xl opacity-20">📸</span>
                                    )}
                                </div>
                            </div>

                            <div className="modal-action gap-3">
                                <button type="button" className="btn btn-ghost px-8" onClick={() => { setIsModalOpen(false); resetForm(); }}>Cancel</button>
                                <button type="submit" disabled={uploading} className="btn btn-primary px-10 shadow-xl shadow-primary/20">
                                    {editId ? 'Apply Changes' : 'Publish Property'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
