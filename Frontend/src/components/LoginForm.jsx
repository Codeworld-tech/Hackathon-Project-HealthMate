import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setMsg("Logging in...");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (!res.ok) {
        setMsg(data.msg || "Login failed 😔");
        return;
      }

      if (data.token) {
        localStorage.setItem("hm_token", data.token);
        setMsg("Login successful! Redirecting... 🎉");
        setTimeout(() => {
          window.location.href = "/home";
        }, 1000);
      } else {
        setMsg("No token received");
      }
    } catch (error) {
      console.error(error);
      setMsg("Server error 💔");
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 border border-gray-600 rounded-lg mb-4 bg-slate-100 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 border border-gray-600 rounded-lg mb-6 bg-slate-100 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button
        className="w-full bg-gradient-to-r from-blue-900 to-emerald-900 hover:from-blue-600 hover:to-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-[1.01] shadow-lg shadow-green-500/30"
      >
        Login
      </button>

      <p className="text-sm text-center mt-4 text-gray-300 font-medium">{msg}</p>
    </form>
  );
}
