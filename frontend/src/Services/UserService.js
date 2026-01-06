import { authHeader } from "./AuthHeader";

const API_URL = "http://localhost:8080/api/users";

export const getUsers = async () => {
    const res = await fetch(API_URL, {
        headers: authHeader()
    });

    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
};

export const deleteUser = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: authHeader()
    });

    if (!res.ok) throw new Error("Failed to delete user");
};

export const assignRole = async (id, role) => {
    const res = await fetch(`${API_URL}/${id}/role`, {
        method: "PUT",
        headers: authHeader(),
        body: JSON.stringify({ role })
    });

    if (!res.ok) throw new Error("Failed to assign role");
    return res.json();
};
