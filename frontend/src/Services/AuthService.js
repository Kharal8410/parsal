const API_URL = "http://localhost:8080/api/auth";

/**
 * LOGIN
 */
export async function login(email, password) {
    const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    if (!res.ok) throw new Error("Login failed");

    const user = await res.json();
    localStorage.setItem("user", JSON.stringify(user));
    return user;
}

/**
 * REGISTER
 */
export async function register(email, password, fullName) {
    const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, fullName })
    });

    if (!res.ok) throw new Error("Registration failed");

    return res.json();
}

/**
 * LOGOUT
 */
export function logout() {
    localStorage.removeItem("user");
}

/**
 * CURRENT USER
 */
export function getCurrentUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
}
