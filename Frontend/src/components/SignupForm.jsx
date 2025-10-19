import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  async function handleSignup(e) {
    e.preventDefault();
    setMsg("Creating account...");

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMsg(data.msg || "Signup failed 😔");
        return;
      }

      localStorage.setItem("hm_token", data.token);
      setMsg("Signup successful! Redirecting... 🎉");
      setTimeout(() => navigate("/home"), 1000);
    } catch (error) {
      console.error(error);
      setMsg("Server error 💔");
    }
  }

  return (
    <form onSubmit={handleSignup}>
      <input
        type="text"
        placeholder="Full Name"
        className="w-full p-3 border border-gray-600 rounded-lg mb-4 bg-slate-100 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 border border-gray-600 rounded-lg mb-4 bg-slate-100 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 border border-gray-600 rounded-lg mb-6 bg-slate-100 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button
        className="w-full bg-gradient-to-r from-blue-900 to-emerald-900 hover:from-blue-600 hover:to-emerald-600 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-[1.01] shadow-lg shadow-green-500/30"
      >
        Sign Up
      </button>

      <p className="text-sm text-center mt-4 text-gray-300 font-medium">{msg}</p>
    </form>
  );
}
