import { Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import HomePage from "./pages/HomePage";
import "./index.css";

function App() {
  const token = localStorage.getItem("hm_token");

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <Routes>
        <Route
          path="/"
          element={token ? <Navigate to="/home" /> : <AuthPage />}
        />
        <Route
          path="/home"
          element={!token ? <Navigate to="/" /> : <HomePage />}
        />
      </Routes>
    </div>
  );
}

export default App;