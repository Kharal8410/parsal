// src/components/ParcelForm.js
import React, { useState, useEffect } from "react";
import {createParcel, updateParcel} from "../Services/  ParcelService";

const ParcelForm = ({ selectedParcel, onSuccess, clearSelection }) => {
    const [parcel, setParcel] = useState({
        senderName: "",
        receiverName: "",
        status: "Registered",
    });

    useEffect(() => {
        if (selectedParcel) {
            setParcel({ ...selectedParcel }); // Pre-fill form for update
        } else {
            setParcel({ senderName: "", receiverName: "", status: "Registered" });
        }
    }, [selectedParcel]);

    const handleChange = (e) => {
        setParcel({ ...parcel, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedParcel) {
                await updateParcel(selectedParcel.id, parcel); // Dynamic update
            } else {
                await createParcel(parcel);
            }
            onSuccess();
            clearSelection();
        } catch (err) {
            console.error(err);
            alert(err.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="senderName"
                placeholder="Sender Name"
                value={parcel.senderName}
                onChange={handleChange}
                required
            />
            <input
                type="text"
                name="receiverName"
                placeholder="Receiver Name"
                value={parcel.receiverName}
                onChange={handleChange}
                required
            />
            <select name="status" value={parcel.status} onChange={handleChange}>
                <option value="Registered">Registered</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
            </select>
            <button type="submit">{selectedParcel ? "Update" : "Create"} Parcel</button>
            {selectedParcel && (
                <button type="button" onClick={clearSelection}>
                    Cancel
                </button>
            )}
        </form>
    );
};

export default ParcelForm;