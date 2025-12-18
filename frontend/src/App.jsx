// frontend/src/App.jsx
import "./App.css";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import PortalPage from "./pages/PortalPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import { useLocation } from "react-router-dom";
import Footer from "./components/Footer";


const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  return (
    <div
      style={{
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        backgroundColor: "#f3f4f6",
        minHeight: "100vh"
      }}
    >
      <nav
        // style={{
        //   padding: "14px 40px",
        //   display: "flex",
        //   alignItems: "center",
        //   justifyContent: "space-between",
        //   backgroundColor: "#020617",
        //   color: "white",
        //   boxShadow: "0 1px 4px rgba(15,23,42,0.7)",
        //   position: "sticky",
        //   top: 0,
        //   zIndex: 20
        // }}
        className="navbar"
      >
        {/* Left: logo + title */}
        <div className="nav-left">
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background:
                "linear-gradient(135deg, #22c55e, #16a34a, #15803d)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: "18px",
              boxShadow: "0 4px 10px rgba(34,197,94,0.55)"
            }}
          >
            G
          </div>
          <span
            style={{
              fontWeight: 700,
              fontSize: "20px",
              letterSpacing: "0.02em"
            }}
          >
            Government Info Portal
          </span>
        </div>

        {/* Right: nav links + user */}
        <div
          // style={{
          //   display: "flex",
          //   alignItems: "center",
          //   gap: "18px",
          //   fontSize: "14px"
          // }}
           className="nav-right"
        >
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              opacity: 0.9
            }}
          >
            <span>🏠</span>
            <span>Home</span>
          </Link>

          {user && user.role === "admin" && (
            <Link
              to="/admin"
              style={{
                color: "white",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                opacity: 0.9
              }}
            >
              <span>🛠️</span>
              <span>Admin</span>
            </Link>
           

          )}

          {user ? (
            <>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "4px 10px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(15,23,42,0.8)",
                  border: "1px solid rgba(148,163,184,0.5)"
                }}
              >
                <div
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "999px",
                    backgroundColor: "#1f2937",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "14px",
                    fontWeight: 600
                  }}
                >
                  {user.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <span style={{ fontSize: "12px", fontWeight: 500 }}>
                    {user.name}
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "#9ca3af"
                    }}
                  >
                    {user.role}
                  </span>
                </div>
              </div>

              <button
                onClick={logout}
                style={{
                  padding: "7px 14px",
                  borderRadius: "999px",
                  border: "none",
                  backgroundColor: "#f97316",
                  color: "white",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  boxShadow: "0 6px 14px rgba(248,113,113,0.55)"
                }}
              >
                <span>↩️</span>
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  color: "white",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 10px",
                  borderRadius: "999px",
                  border: "1px solid rgba(148,163,184,0.6)",
                  fontSize: "13px"
                }}
              >
                <span>🔐</span>
                <span>Login</span>
              </Link>
              <Link
                to="/register"
                style={{
                  color: "#0f172a",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "7px 12px",
                  borderRadius: "999px",
                  backgroundColor: "white",
                  fontSize: "13px",
                  fontWeight: 600
                }}
              >
                <span>📝</span>
                <span>Register</span>
              </Link>
            </>
          )}
        </div>
      </nav>

      <div
        // style={{
        //   padding: "24px 40px",
        //   minHeight: "calc(100vh - 64px)",
        //   boxSizing: "border-box"
        // }}
        className="app-content"
      >
        {children}
      </div>
      {location.pathname === "/" && <Footer />}

    </div>
  );
};

const PrivateRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user && user.role === "admin" ? children : <Navigate to="/" />;
};

const App = () => {
  return (
    
      <Layout>
        <Routes>
          <Route path="/" element={<PortalPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              </PrivateRoute>
            }
          />
        </Routes>
      </Layout>
  
  );
};

export default App;
