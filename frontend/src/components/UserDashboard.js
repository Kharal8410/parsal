import React, { useEffect, useState } from "react";
import { getCurrentUser, logout as authLogout } from "../Services/AuthService";
import { getParcels, createParcel, updateParcel, deleteParcel } from "../Services/  ParcelService";
import { connectWebSocket } from "../Services/WebSocketService";

function UserDashboard({ logout }) {
    const [user, setUser] = useState(null);
    const [parcels, setParcels] = useState([]);
    const [editingParcelId, setEditingParcelId] = useState(null);
    const [parcelForm, setParcelForm] = useState({});

    const [receiverName, setReceiverName] = useState("");
    const [parcelName, setParcelName] = useState("");
    const [parcelDescription, setParcelDescription] = useState("");

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (!currentUser) {
            logout();
            return;
        }
        setUser(currentUser);
        loadParcels(currentUser);
        connectWebSocket();
    }, []);

    const loadParcels = async (currentUser) => {
        const allParcels = await getParcels();
        const userParcels = allParcels.filter(p => p.senderName === currentUser.fullName);
        setParcels(userParcels);
    };

    const handleCreateParcel = async (e) => {
        e.preventDefault();
        const newParcel = await createParcel({
            senderName: user.fullName,
            receiverName,
            parcelName,
            parcelDescription,
            status: "CREATED"
        });
        setReceiverName("");
        setParcelName("");
        setParcelDescription("");
        setParcels(prev => [...prev, newParcel]);
    };

    const startEdit = (parcel) => {
        setEditingParcelId(parcel.id);
        setParcelForm({
            receiverName: parcel.receiverName,
            parcelName: parcel.parcelName,
            parcelDescription: parcel.parcelDescription
        });
    };

    const saveEdit = async (id) => {
        const updatedParcel = {
            receiverName: parcelForm.receiverName,
            parcelName: parcelForm.parcelName,
            parcelDescription: parcelForm.parcelDescription
        };
        await updateParcel(id, updatedParcel);
        setEditingParcelId(null);
        loadParcels(user);
    };

    const handleDeleteParcel = async (id) => {
        await deleteParcel(id);
        setParcels(prev => prev.filter(p => p.id !== id));
    };

    const handleLogout = () => {
        authLogout();
        logout();
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case "CREATED": return "bg-blue-100 text-blue-800 border-blue-200";
            case "IN_TRANSIT": return "bg-amber-100 text-amber-800 border-amber-200";
            case "DELIVERED": return "bg-green-100 text-green-800 border-green-200";
            default: return "bg-slate-100 text-slate-800 border-slate-200";
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            {/* 1. PROFESSIONAL NAVBAR */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-3 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-1.5 rounded-lg shadow-indigo-200 shadow-lg">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    </div>
                    <span className="text-xl font-black tracking-tight text-slate-800">Swift<span className="text-indigo-600">Ship</span></span>
                </div>
                <div className="flex items-center gap-4">
                    <div className="hidden md:block text-right">
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Standard Account</p>
                        <p className="text-sm font-bold text-slate-700">{user?.fullName}</p>
                    </div>
                    <button onClick={handleLogout} className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-red-600 transition-all">
                        Logout
                    </button>
                </div>
            </nav>

            {/* 2. HERO WELCOME SECTION WITH BACKGROUND */}
            <header className="relative h-[300px] flex items-center overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000"
                    alt="Logistics Background"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
                <div className="relative max-w-6xl mx-auto px-8 w-full">
                    <span className="bg-indigo-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter mb-4 inline-block">Dashboard Overview</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-2">Hello, {user?.fullName?.split(' ')[0]}! 👋</h2>
                    <p className="text-slate-300 max-w-md text-lg">Manage your shipments, track real-time deliveries, and expand your business reach effortlessly.</p>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 -mt-12 relative z-10 pb-20">
                {/* 3. QUICK STATS CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Active Shipments', val: parcels.length, color: 'text-indigo-600' },
                        { label: 'In Transit', val: '0', color: 'text-amber-600' },
                        { label: 'Delivered', val: '0', color: 'text-green-600' },
                        { label: 'System Status', val: 'Live', color: 'text-emerald-500' }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                            <p className={`text-3xl font-black ${stat.color} mt-1`}>{stat.val}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* 4. SHIPMENT FORM (LITE PRO STYLE) */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden sticky top-24">
                            <div className="p-8">
                                <h3 className="text-xl font-bold text-slate-800 mb-1">New Shipment</h3>
                                <p className="text-sm text-slate-500 mb-6">Fill in the details to generate a tracking ID.</p>

                                <form onSubmit={handleCreateParcel} className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-700 ml-1">Receiver Details</label>
                                        <input
                                            className="w-full bg-slate-50 border-slate-200 border rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                                            placeholder="Receiver Full Name"
                                            value={receiverName}
                                            onChange={(e) => setReceiverName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-700 ml-1">Parcel Identity</label>
                                        <input
                                            className="w-full bg-slate-50 border-slate-200 border rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
                                            placeholder="e.g. Electronics Box #4"
                                            value={parcelName}
                                            onChange={(e) => setParcelName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-700 ml-1">Manifest / Description</label>
                                        <textarea
                                            className="w-full bg-slate-50 border-slate-200 border rounded-xl p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm min-h-[80px]"
                                            placeholder="What's inside?"
                                            value={parcelDescription}
                                            onChange={(e) => setParcelDescription(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2 group"
                                    >
                                        Create Shipment
                                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* 5. PARCEL TABLE */}
                    <div className="lg:col-span-8">
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h3 className="font-bold text-slate-800">Shipment History</h3>
                                <button className="text-indigo-600 text-xs font-bold hover:underline">Export CSV</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                    <tr className="text-left border-b border-slate-100">
                                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Item</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Receiver</th>
                                        <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                        <th className="px-6 py-4 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                    {parcels.length === 0 ? (
                                        <tr><td colSpan="4" className="px-6 py-20 text-center text-slate-400">No shipments found.</td></tr>
                                    ) : (
                                        parcels.map(parcel => (
                                            <tr key={parcel.id} className="hover:bg-indigo-50/30 transition-colors group">
                                                {editingParcelId === parcel.id ? (
                                                    <td colSpan="4" className="p-4 bg-indigo-50">
                                                        <div className="flex gap-2">
                                                            <input className="flex-1 border p-2 rounded-lg text-sm" value={parcelForm.parcelName} onChange={e => setParcelForm({...parcelForm, parcelName: e.target.value})} />
                                                            <button onClick={() => saveEdit(parcel.id)} className="bg-green-600 text-white px-4 rounded-lg text-xs font-bold">Save</button>
                                                            <button onClick={() => setEditingParcelId(null)} className="bg-slate-200 px-4 rounded-lg text-xs font-bold text-slate-600">Cancel</button>
                                                        </div>
                                                    </td>
                                                ) : (
                                                    <>
                                                        <td className="px-6 py-5">
                                                            <div className="flex flex-col">
                                                                <span className="font-bold text-slate-800 text-sm">#{parcel.id.toString().slice(-5)} - {parcel.parcelName}</span>
                                                                <span className="text-xs text-slate-400 italic">{parcel.parcelDescription}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-5 text-sm font-semibold text-slate-600">{parcel.receiverName}</td>
                                                        <td className="px-6 py-5">
                                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black border uppercase tracking-tighter ${getStatusStyle(parcel.status)}`}>
                                                                    {parcel.status}
                                                                </span>
                                                        </td>
                                                        <td className="px-6 py-5 text-right">
                                                            {parcel.status === "CREATED" && (
                                                                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    <button onClick={() => startEdit(parcel)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-white rounded-lg shadow-sm">
                                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2.5 2.5 0 113.536 3.536L12 20.412H9v-3l9.939-9.939z" /></svg>
                                                                    </button>
                                                                    <button onClick={() => handleDeleteParcel(parcel.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-white rounded-lg shadow-sm">
                                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </td>
                                                    </>
                                                )}
                                            </tr>
                                        ))
                                    )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default UserDashboard;