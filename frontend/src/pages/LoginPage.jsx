// frontend/src/pages/LoginPage.jsx

import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

// const API = "http://localhost:5000/api";
const API = import.meta.env.VITE_API_URL;

const LoginPage = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(`${API}/auth/login`, form);
      
     login({
      token: res.data.token,
      ...res.data.user
    });
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please check your details."
      );
    }
  };

  return (
    <div
      style={{
        /* navbar की height approx 56–64px मानकर full viewport से वही minus किया */
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f3f4f6", // हल्का grey/white background
        padding: "16px"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "#0f172a",
          borderRadius: "18px",
          padding: "28px 28px 24px",
          boxShadow: "0 20px 40px rgba(15,23,42,0.40)",
          color: "white",
          border: "1px solid rgba(148,163,184,0.35)"
        }}
      >
        <div style={{ marginBottom: "20px", textAlign: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "44px",
              height: "44px",
              borderRadius: "999px",
              background:
                "linear-gradient(135deg, #4ade80, #22c55e, #16a34a)",
              marginBottom: "10px",
              boxShadow: "0 8px 20px rgba(34,197,94,0.6)"
            }}
          >
            <span style={{ fontWeight: 800, fontSize: "20px" }}>G</span>
          </div>
          <h2
            style={{
              fontSize: "24px",
              fontWeight: 700,
              marginBottom: "4px"
            }}
          >
            Welcome back
          </h2>
          <p style={{ fontSize: "14px", color: "#cbd5f5" }}>
            Government Info Portal में लॉगिन करके अपनी सभी सेवाएँ देखें।
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "14px" }}>
            <label
              htmlFor="email"
              style={{
                display: "block",
                fontSize: "13px",
                marginBottom: "6px",
                color: "#e5e7eb"
              }}
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              style={{
                width: "100%",
                padding: "9px 11px",
                borderRadius: "10px",
                border: "1px solid rgba(148,163,184,0.7)",
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                color: "white",
                fontSize: "14px",
                outline: "none"
              }}
            />
          </div>

          <div style={{ marginBottom: "6px" }}>
            <label
              htmlFor="password"
              style={{
                display: "block",
                fontSize: "13px",
                marginBottom: "6px",
                color: "#e5e7eb"
              }}
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              style={{
                width: "100%",
                padding: "9px 11px",
                borderRadius: "10px",
                border: "1px solid rgba(148,163,184,0.7)",
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                color: "white",
                fontSize: "14px",
                outline: "none"
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
              fontSize: "12px",
              color: "#9ca3af"
            }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <input
                type="checkbox"
                style={{ accentColor: "#22c55e" }}
              />
              Remember me
            </label>
            <span style={{ opacity: 0.8 }}>Forgot password?</span>
          </div>

          {error && (
            <div
              style={{
                marginBottom: "10px",
                padding: "8px 10px",
                fontSize: "12px",
                borderRadius: "8px",
                backgroundColor: "rgba(248,113,113,0.12)",
                border: "1px solid rgba(248,113,113,0.6)",
                color: "#fecaca"
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px 14px",
              marginTop: "4px",
              borderRadius: "999px",
              border: "none",
              background:
                "linear-gradient(135deg, #22c55e, #16a34a, #15803d)",
              color: "white",
              fontWeight: 600,
              fontSize: "15px",
              cursor: "pointer",
              boxShadow: "0 12px 25px rgba(22,163,74,0.55)"
            }}
          >
            Sign in
          </button>
        </form>

        <div
          style={{
            marginTop: "14px",
            textAlign: "center",
            fontSize: "13px",
            color: "#9ca3af"
          }}
        >
          <span>New to the portal? </span>
          <Link
            to="/register"
            style={{
              color: "#4ade80",
              textDecoration: "none",
              fontWeight: 500
            }}
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
