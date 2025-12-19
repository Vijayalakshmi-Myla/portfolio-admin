"use client";

import { login } from "@/lib/api";
import { useState } from "react";

export default function Login() {
  const [loading,setLoading]=useState(false)
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await login({
        email: e.target.email.value,
        password: e.target.password.value,
      });

      if (!data.token) throw new Error("Token not received");

      localStorage.setItem("token", data.token);
      console.log("Token stored:", localStorage.getItem("token"));
      window.location.href = "/dashboard";
    } catch (err) {
      console.error(err);
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-200 via-pink-100 to-indigo-200">
      <form
        onSubmit={submit}
        className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm animate-fade-in"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Admin Login
        </h2>

        <div className="flex flex-col gap-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            required
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
        )}

        <button
          type="submit"
          className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          © 2025 Your Portfolio
        </p>
      </form>
    </div>
  );
}
