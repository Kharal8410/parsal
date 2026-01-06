import React, { useEffect, useState } from "react";
import "./Dashboard.css";

import { connectWebSocket } from "../Services/WebSocketService";
import {deleteParcel, getParcels} from "../Services/  ParcelService";

const ParcelDashboard = ({ onEdit, refreshKey }) => {
    const [parcels, setParcels] = useState([]);
    const [notifications, setNotifications] = useState([]);

    const fetchParcels = async () => {
        try {
            const data = await getParcels();
            setParcels(data);
        } catch (err) {
            console.error(err);
            alert("Failed to fetch parcels");
        }
    };

    useEffect(() => {
        fetchParcels();
    }, [refreshKey]);

    // 🔔 WebSocket listener
    useEffect(() => {
        connectWebSocket((notification) => {
            setNotifications(prev => [notification, ...prev]);
        });
    }, []);

    const handleDelete = async (parcelId) => {
        if (!window.confirm("Are you sure you want to delete this parcel?")) return;
        try {
            await deleteParcel(parcelId);
            await fetchParcels();
        } catch (err) {
            console.error(err);
            alert("Failed to delete parcel");
        }
    };

    return (
        <div>
            <h2>Parcel List</h2>

            <div className="notification-box">
                <h3>🔔 Notifications</h3>
                {notifications.length === 0 && <p>No notifications yet</p>}
                <ul>
                    {notifications.map((n, index) => (
                        <li key={index}>
                            <strong>{n.action}</strong> — {n.message}
                        </li>
                    ))}
                </ul>
            </div>

            <table border="1" cellPadding="5">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Sender</th>
                    <th>Receiver</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {parcels.map((p) => (
                    <tr key={p.id}>
                        <td>{p.id}</td>
                        <td>{p.senderName}</td>
                        <td>{p.receiverName}</td>
                        <td>{p.status}</td>
                        <td>
                            <button onClick={() => onEdit(p)}>Edit</button>
                            <button onClick={() => handleDelete(p.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default ParcelDashboard;
