import { authHeader } from "./AuthHeader";

const API_URL = "http://localhost:8080/api/parcels";

/**
 * GET all parcels
 */
export const getParcels = async () => {
    const res = await fetch(API_URL, {
        headers: authHeader(),
    });

    if (!res.ok) {
        throw new Error("Failed to fetch parcels");
    }

    return res.json();
};

/**
 * CREATE parcel
 * parcel = { senderName, receiverName, parcelName, parcelDescription, status }
 */
export const createParcel = async (parcel) => {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify(parcel),
    });

    if (!res.ok) {
        throw new Error("Failed to create parcel");
    }

    return res.json();
};

/**
 * UPDATE parcel
 */
export const updateParcel = async (id, parcel) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: authHeader(),
        body: JSON.stringify(parcel),
    });

    if (!res.ok) {
        throw new Error("Failed to update parcel");
    }

    return res.json();
};

/**
 * DELETE parcel
 */
export const deleteParcel = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: authHeader(),
    });

    if (!res.ok) {
        throw new Error("Failed to delete parcel");
    }
};
