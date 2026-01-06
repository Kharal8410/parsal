import React, { useEffect, useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import { getCurrentUser, logout as doLogout } from "./Services/AuthService";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
    const [page, setPage] = useState("login");
    const [user, setUser] = useState(null);

    // RESTORE SESSION ON PAGE REFRESH
    useEffect(() => {
        const savedUser = getCurrentUser();

        if (savedUser) {
            setUser(savedUser);
            setPage(savedUser.role === "ADMIN" ? "admin" : "user");
        }
    }, []);

    const handleLogin = (loggedUser) => {
        setUser(loggedUser);
        setPage(loggedUser.role === "ADMIN" ? "admin" : "user");
    };

    const logout = () => {
        doLogout();
        setUser(null);
        setPage("login");
    };

    return (
        <>
            {/* 🔔 TOAST CONTAINER (GLOBAL) */}
            <ToastContainer position="top-right" autoClose={3000} />

            {page === "register" && (
                <Register backToLogin={() => setPage("login")} />
            )}

            {page === "admin" && (
                <AdminDashboard logout={logout} />
            )}

            {page === "user" && (
                <UserDashboard logout={logout} />
            )}

            {page === "login" && (
                <Login
                    onLogin={handleLogin}
                    openRegister={() => setPage("register")}
                />
            )}
        </>
    );
}

export default App;
