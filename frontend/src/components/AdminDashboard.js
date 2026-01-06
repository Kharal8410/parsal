import React, { useEffect, useState } from "react";
import { getUsers, deleteUser, assignRole } from "../Services/UserService";
import { deleteParcel, getParcels, updateParcel } from "../Services/  ParcelService";
import { getCurrentUser, logout as authLogout } from "../Services/AuthService";
import { toast } from "react-toastify";
import { connectWebSocket } from "../Services/WebSocketService";

function AdminDashboardComponent({ logout }) {
    const [users, setUsers] = useState([]);
    const [parcels, setParcels] = useState([]);
    const [editingParcelId, setEditingParcelId] = useState(null);
    const [parcelForm, setParcelForm] = useState({});
    const [user, setUser] = useState(null);

    useEffect(() => {
        const currentUser = getCurrentUser();
        if (!currentUser) {
            logout();
            return;
        }
        setUser(currentUser);
        loadData();

        connectWebSocket((notification) => {
            if (notification.action === "UPDATED") {
                toast.success(notification.message);
            } else if (notification.action === "DELETED") {
                toast.error(notification.message);
            } else {
                toast.info(notification.message);
            }
        });
    }, [logout]);

    const handleLogout = () => {
        authLogout();
        logout();
    };

    const loadData = async () => {
        const u = await getUsers();
        const p = await getParcels();
        setUsers(Array.isArray(u) ? u : []);
        setParcels(Array.isArray(p) ? p : []);
    };

    const stats = {
        total: parcels.length,
        delivered: parcels.filter(p => p.status === "DELIVERED").length,
        transit: parcels.filter(p => p.status === "IN_TRANSIT").length,
        pending: parcels.filter(p => p.status === "CREATED").length
    };

    const startEdit = (parcel) => {
        setEditingParcelId(parcel.id);
        setParcelForm({ ...parcel });
    };

    const saveEdit = async (id) => {
        await updateParcel(id, parcelForm);
        setEditingParcelId(null);
        loadData();
    };

    const handleDeleteParcel = async (id) => {
        await deleteParcel(id);
        loadData();
    };

    const handleDeleteUser = async (id) => {
        await deleteUser(id);
        toast.success("User deleted successfully!");
        loadData();
    };

    const handleAssignRole = async (id, role) => {
        await assignRole(id, role);
        toast.info(`Role updated to ${role}`);
        loadData();
    };

    // Helper for status styling
    const getStatusStyle = (status) => {
        switch (status) {
            case "DELIVERED": return "bg-emerald-50 text-emerald-700 border-emerald-100";
            case "IN_TRANSIT": return "bg-amber-50 text-amber-700 border-amber-100";
            case "CREATED": return "bg-blue-50 text-blue-700 border-blue-100";
            default: return "bg-slate-50 text-slate-600 border-slate-100";
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
            {/* PRO NAVBAR */}
            <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-8 py-3 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-200">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                    </div>
                    <h1 className="text-lg font-bold tracking-tight text-slate-800">ADMIN<span className="text-indigo-600">PANEL</span></h1>
                </div>
                <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold leading-none mb-1">Authenticated As</p>
                        <p className="text-sm font-semibold text-slate-700">{user?.fullName || user?.email}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="bg-slate-900 hover:bg-red-600 text-white px-5 py-2 rounded-full text-xs font-bold transition-all duration-200 shadow-md"
                    >
                        Sign Out
                    </button>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto p-6 md:p-8 space-y-8">
                {/* STATS SECTION */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <StatCard title="Total Shipments" value={stats.total} icon="📦" color="indigo" />
                    <StatCard title="Delivered" value={stats.delivered} icon="✅" color="emerald" />
                    <StatCard title="In Transit" value={stats.transit} icon="🚚" color="amber" />
                    <StatCard title="Pending" value={stats.pending} icon="🕒" color="rose" />
                </div>

                {/* PARCEL MANAGEMENT */}
                <Section title="Parcel Management" badge={`${parcels.length} Active`}>
                    <Table headers={["ID", "Sender", "Receiver", "Parcel Info", "Status", "Actions"]}>
                        {parcels.map(parcel => (
                            <tr key={parcel.id} className="hover:bg-slate-50 transition-colors group">
                                <td className="px-4 py-4 text-xs font-bold text-slate-400">#{parcel.id.toString().slice(-4)}</td>
                                {editingParcelId === parcel.id ? (
                                    <>
                                        <td className="p-2">
                                            <input className="w-full border rounded-lg px-2 py-1.5 text-sm focus:ring-2 ring-indigo-500 outline-none" value={parcelForm.senderName || ""} onChange={e => setParcelForm({ ...parcelForm, senderName: e.target.value })} />
                                        </td>
                                        <td className="p-2">
                                            <input className="w-full border rounded-lg px-2 py-1.5 text-sm focus:ring-2 ring-indigo-500 outline-none" value={parcelForm.receiverName || ""} onChange={e => setParcelForm({ ...parcelForm, receiverName: e.target.value })} />
                                        </td>
                                        <td className="p-2">
                                            <div className="space-y-1">
                                                <input className="w-full border rounded px-2 py-1 text-xs" placeholder="Name" value={parcelForm.parcelName || ""} onChange={e => setParcelForm({ ...parcelForm, parcelName: e.target.value })} />
                                                <input className="w-full border rounded px-2 py-1 text-xs" placeholder="Desc" value={parcelForm.parcelDescription || ""} onChange={e => setParcelForm({ ...parcelForm, parcelDescription: e.target.value })} />
                                            </div>
                                        </td>
                                        <td className="p-2">
                                            <select className="w-full border rounded-lg px-2 py-1.5 text-sm bg-white" value={parcelForm.status} onChange={e => setParcelForm({ ...parcelForm, status: e.target.value })}>
                                                <option>CREATED</option>
                                                <option>IN_TRANSIT</option>
                                                <option>DELIVERED</option>
                                            </select>
                                        </td>
                                        <td className="p-2">
                                            <div className="flex gap-1">
                                                <button className="bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm" onClick={() => saveEdit(parcel.id)}>Save</button>
                                                <button className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold" onClick={() => setEditingParcelId(null)}>X</button>
                                            </div>
                                        </td>
                                    </>
                                ) : (
                                    <>
                                        <td className="px-4 py-4 text-sm font-semibold text-slate-700">{parcel.senderName}</td>
                                        <td className="px-4 py-4 text-sm font-semibold text-slate-700">{parcel.receiverName}</td>
                                        <td className="px-4 py-4">
                                            <div className="text-sm font-bold text-slate-800">{parcel.parcelName}</div>
                                            <div className="text-xs text-slate-400 italic truncate max-w-[150px]">{parcel.parcelDescription}</div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black border uppercase tracking-wider ${getStatusStyle(parcel.status)}`}>
                                                {parcel.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => startEdit(parcel)} className="p-2 bg-white border border-slate-200 text-indigo-600 rounded-lg hover:bg-indigo-50 shadow-sm">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                                </button>
                                                <button onClick={() => handleDeleteParcel(parcel.id)} className="p-2 bg-white border border-slate-200 text-rose-600 rounded-lg hover:bg-rose-50 shadow-sm">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </>
                                )}
                            </tr>
                        ))}
                    </Table>
                </Section>

                {/* USER MANAGEMENT */}
                <Section title="User Directory" badge={`${users.length} Registered`}>
                    <Table headers={["Account ID", "Name", "Email Address", "Permission", "Actions"]}>
                        {users.map(u => (
                            <tr key={u.id} className="hover:bg-slate-50 transition-colors group">
                                <td className="px-4 py-4 text-xs font-mono text-slate-400 uppercase">{u.id.toString().slice(-6)}</td>
                                <td className="px-4 py-4 text-sm font-bold text-slate-700">{u.fullName}</td>
                                <td className="px-4 py-4 text-sm text-slate-500 font-medium">{u.email}</td>
                                <td className="px-4 py-4">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-black tracking-widest uppercase border ${u.role === 'ADMIN' ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-slate-50 text-slate-500 border-slate-100'}`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td className="px-4 py-4 text-right">
                                    <div className="flex gap-1 justify-end">
                                        <button onClick={() => handleAssignRole(u.id, "ADMIN")} className="text-[10px] font-bold bg-white border px-2 py-1 rounded hover:bg-purple-50 hover:text-purple-700 transition-all">Make Admin</button>
                                        <button onClick={() => handleAssignRole(u.id, "USER")} className="text-[10px] font-bold bg-white border px-2 py-1 rounded hover:bg-amber-50 hover:text-amber-700 transition-all">Make User</button>
                                        <button onClick={() => handleDeleteUser(u.id)} className="text-[10px] font-bold bg-rose-50 text-rose-600 px-2 py-1 rounded hover:bg-rose-600 hover:text-white transition-all">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </Table>
                </Section>
            </main>
        </div>
    );
}

/* ---------- LITE PRO REUSABLE COMPONENTS ---------- */

const StatCard = ({ title, value, icon, color }) => {
    const bgColors = {
        indigo: "bg-indigo-600 shadow-indigo-100",
        emerald: "bg-emerald-600 shadow-emerald-100",
        amber: "bg-amber-500 shadow-amber-100",
        rose: "bg-rose-500 shadow-rose-100"
    };
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-md transition-shadow cursor-default">
            <div>
                <h4 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{title}</h4>
                <p className="text-3xl font-black text-slate-800">{value}</p>
            </div>
            <div className={`${bgColors[color]} w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-lg transform group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
        </div>
    );
};

const Section = ({ title, badge, children }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest">{title}</h2>
            {badge && <span className="bg-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">{badge}</span>}
        </div>
        <div className="p-2">{children}</div>
    </div>
);

const Table = ({ headers, children }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full text-left">
            <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <tr>
                {headers.map(h => (
                    <th key={h} className="px-4 py-3 border-b border-slate-100">{h}</th>
                ))}
            </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">{children}</tbody>
        </table>
    </div>
);

export default AdminDashboardComponent;