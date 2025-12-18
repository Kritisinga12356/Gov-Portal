// frontend/src/pages/AdminDashboard.jsx

import { useContext, useEffect, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { AuthContext } from "../context/AuthContext.jsx";

const API = import.meta.env.VITE_API_URL;

const chipColor = (type) => {
  switch (type) {
    case "website":
      return "#3b82f6";
    case "scheme":
      return "#10b981";
    case "job":
      return "#f97316";
    case "scholarship":
      return "#8b5cf6";
    default:
      return "#6b7280";
  }
};

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [resources, setResources] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    title: "",
    type: "website",
    url: "",
    description: ""
  });

  const authHeader = {
    headers: {
      Authorization: `Bearer ${user?.token}`
    }
  };

  const fetchResources = async () => {
    const res = await axios.get(`${API}/resources`, authHeader);
    setResources(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get(`${API}/auth/users`, authHeader);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchResources();
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    await axios.post(`${API}/resources`, form, authHeader);
    setForm({
      title: "",
      type: "website",
      url: "",
      description: ""
    });
    fetchResources(); 
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/resources/${id}`, authHeader);
    fetchResources();
  };

  const handleMarkUpdate = async (id) => {
    await axios.put(`${API}/resources/${id}/mark-update`, {}, authHeader);
    fetchResources();
  };

  const formatLastUpdated = (r) => {
    if (!r.lastUpdatedFromPortal) return "Never fetched";
    return dayjs(r.lastUpdatedFromPortal).format("DD MMM YYYY, HH:mm");
  };

  const sourceTypeLabel = (st) => {
    if (!st || st === "manual") return "MANUAL";
    if (st === "html-scrape") return "AUTO: HTML";
    if (st === "rss") return "AUTO: RSS";
    if (st === "api") return "AUTO: API";
    return st.toUpperCase();
  };

  const sourceTypeBg = (st) => {
    if (!st || st === "manual") return "rgba(107,114,128,0.15)";
    if (st === "html-scrape") return "rgba(37,99,235,0.12)";
    if (st === "rss") return "rgba(16,185,129,0.12)";
    if (st === "api") return "rgba(234,179,8,0.12)";
    return "rgba(107,114,128,0.15)";
  };

  const sourceTypeColor = (st) => {
    if (!st || st === "manual") return "#4b5563";
    if (st === "html-scrape") return "#1d4ed8";
    if (st === "rss") return "#0f766e";
    if (st === "api") return "#92400e";
    return "#4b5563";
  };

  const isAutoSource = (r) =>
    r.sourceType && r.sourceType !== "manual";

  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        paddingTop: "8px"
      }}
    >
      <h1
        style={{
          fontSize: "26px",
          fontWeight: 700,
          marginBottom: "16px",
          color: "#111827"
        }}
      >
        Admin Dashboard
      </h1>

      {/* Top grid: form + users */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1.2fr)",
          gap: "16px",
          marginBottom: "20px"
        }}
      >
        {/* Create / Update card */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "16px 18px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            border: "1px solid #e5e7eb"
          }}
        >
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "10px",
              color: "#111827"
            }}
          >
            Create / Update Govt Resource
          </h2>
          <p
            style={{
              fontSize: "13px",
              color: "#6b7280",
              marginBottom: "12px"
            }}
          >
            यहाँ से नई सरकारी वेबसाइटें, योजनाएँ, नौकरियाँ और छात्रवृत्तियाँ जोड़ें
            या existing resources को update करें।
          </p>

          <form onSubmit={handleCreate} style={{ fontSize: "14px" }}>
            <div style={{ marginBottom: "10px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "4px",
                  fontSize: "13px",
                  color: "#374151"
                }}
              >
                Title
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db"
                }}
                placeholder="e.g. National Scholarship Portal (NSP)"
              />
            </div>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginBottom: "10px"
              }}
            >
              <div style={{ flex: 1 }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontSize: "13px",
                    color: "#374151"
                  }}
                >
                  Type
                </label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db"
                  }}
                >
                  <option value="website">Website</option>
                  <option value="scheme">Scheme</option>
                  <option value="job">Job</option>
                  <option value="scholarship">Scholarship</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div style={{ flex: 2 }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontSize: "13px",
                    color: "#374151"
                  }}
                >
                  URL
                </label>
                <input
                  name="url"
                  value={form.url}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #d1d5db"
                  }}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "4px",
                  fontSize: "13px",
                  color: "#374151"
                }}
              >
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  resize: "vertical"
                }}
                placeholder="Short info about this portal / scheme."
              />
            </div>

            <button
              type="submit"
              style={{
                padding: "8px 16px",
                borderRadius: "999px",
                border: "none",
                backgroundColor: "#2563eb",
                color: "white",
                fontWeight: 500,
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              Save Resource
            </button>
          </form>
        </div>

        {/* Users card */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "16px 18px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            border: "1px solid #e5e7eb"
          }}
        >
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "10px",
              color: "#111827"
            }}
          >
            Users
          </h2>
          <p
            style={{
              fontSize: "13px",
              color: "#6b7280",
              marginBottom: "10px"
            }}
          >
            Registered users और उनकी roles.
          </p>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontSize: "14px"
            }}
          >
            {users.map((u) => (
              <li
                key={u._id}
                style={{
                  padding: "6px 0",
                  borderBottom: "1px solid #f3f4f6",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <div>
                  <div style={{ fontWeight: 500 }}>{u.name}</div>
                  <div style={{ fontSize: "12px", color: "#6b7280" }}>
                    {u.email}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    padding: "3px 8px",
                    borderRadius: "999px",
                    backgroundColor:
                      u.role === "admin"
                        ? "rgba(34,197,94,0.12)"
                        : "rgba(37,99,235,0.08)",
                    color: u.role === "admin" ? "#16a34a" : "#1d4ed8",
                    fontWeight: 600,
                    textTransform: "uppercase"
                  }}
                >
                  {u.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Resources card */}
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "16px 18px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
          border: "1px solid #e5e7eb"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px"
          }}
        >
          <h2
            style={{
              fontSize: "18px",
              fontWeight: 600,
              color: "#111827"
            }}
          >
            All Resources
          </h2>
          <span style={{ fontSize: "13px", color: "#6b7280" }}>
            Total: {resources.length}
          </span>
        </div>

        {resources.length === 0 ? (
          <p style={{ fontSize: "14px", color: "#6b7280" }}>
            अभी कोई resource नहीं है। ऊपर वाले form से पहला resource जोड़ें।
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "12px"
            }}
          >
            {resources.map((r) => (
              <div
                key={r._id}
                style={{
                  borderRadius: "10px",
                  border: "1px solid #e5e7eb",
                  padding: "10px 12px",
                  backgroundColor: "#f9fafb",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "6px"
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        padding: "2px 8px",
                        borderRadius: "999px",
                        backgroundColor: chipColor(r.type),
                        color: "white",
                        fontWeight: 600
                      }}
                    >
                      {r.type.toUpperCase()}
                    </span>

                    <span
                      style={{
                        fontSize: "10px",
                        padding: "2px 8px",
                        borderRadius: "999px",
                        backgroundColor: sourceTypeBg(r.sourceType),
                        color: sourceTypeColor(r.sourceType),
                        fontWeight: 600,
                        textTransform: "uppercase"
                      }}
                    >
                      {sourceTypeLabel(r.sourceType)}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "4px"
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: "14px"
                      }}
                    >
                      {r.title}
                    </div>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#6b7280"
                      }}
                    >
                      Updates: {r.updateCount || 0}
                    </span>
                  </div>

                  <div
                    style={{
                      fontSize: "12px",
                      color: "#4b5563",
                      marginBottom: "6px"
                    }}
                  >
                    {r.description}
                  </div>

                  {r.url && (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontSize: "12px",
                        color: "#2563eb",
                        textDecoration: "none"
                      }}
                    >
                      {r.url}
                    </a>
                  )}

                  <div
                    style={{
                      marginTop: "6px",
                      fontSize: "11px",
                      color: isAutoSource(r) ? "#16a34a" : "#6b7280"
                    }}
                  >
                    {isAutoSource(r)
                      ? `Auto updates enabled • Last fetched: ${formatLastUpdated(
                          r
                        )}`
                      : "Manual updates only"}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "8px",
                    display: "flex",
                    gap: "6px"
                  }}
                >
                  <button
                    onClick={() => handleMarkUpdate(r._id)}
                    style={{
                      flex: 1,
                      padding: "6px 8px",
                      borderRadius: "999px",
                      border: "none",
                      backgroundColor: "#22c55e",
                      color: "white",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontWeight: 500
                    }}
                  >
                    Mark New Update
                  </button>
                  <button
                    onClick={() => handleDelete(r._id)}
                    style={{
                      padding: "6px 8px",
                      borderRadius: "999px",
                      border: "none",
                      backgroundColor: "#ef4444",
                      color: "white",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontWeight: 500
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
