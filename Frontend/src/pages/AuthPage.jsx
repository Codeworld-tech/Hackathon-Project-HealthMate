import React, { useState } from "react";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";

export default function AuthPage() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
      <h1 className="text-2xl font-bold text-center text-blue-900 mb-4">
        HealthMate
      </h1>

      <div className="flex justify-around mb-6">
        <button
          onClick={() => setShowLogin(true)}
          className={`px-4 py-2 rounded-[10px] ${
            showLogin ? "bg-blue-900 text-white" : "bg-gray-200"
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setShowLogin(false)}
          className={`px-4 py-2 rounded-[10px] ${
            !showLogin ? "bg-blue-900 text-white" : "bg-gray-200"
          }`}
        >
          Sign Up
        </button>
      </div>

      {showLogin ? <LoginForm /> : <SignupForm />}
    </div>
  );
}