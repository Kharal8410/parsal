import React, { useState } from "react";
import { login } from "../Services/AuthService";

function Login({ onLogin, openRegister }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const user = await login(email, password);
            onLogin(user);
        } catch (err) {
            setError("Invalid email or password");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

                {/* Header */}
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    📦 Parcel Delivery System
                </h2>

                {/* Error Message */}
                {error && (
                    <div className="mb-4 text-sm text-red-700 bg-red-100 px-4 py-2 rounded">
                        {error}
                    </div>
                )}

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="admin@system.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
                    >
                        Login
                    </button>
                </form>

                {/* Register */}
                <div className="text-center mt-6">
                    <p className="text-sm text-gray-600">
                        Don’t have an account?
                    </p>
                    <button
                        onClick={openRegister}
                        className="mt-2 text-blue-600 font-medium hover:underline"
                    >
                        Register
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Login;
