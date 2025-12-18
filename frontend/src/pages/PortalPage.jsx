// frontend/src/pages/PortalPage.jsx

import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { format } from "date-fns";
import { AuthContext } from "../context/AuthContext.jsx";
import Footer from "../components/Footer";


// const API = "http://localhost:5000/api";
const API = import.meta.env.VITE_API_URL;
const badgeColor = (type) => {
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

const PortalPage = () => {
  const { user } = useContext(AuthContext);
  const [resources, setResources] = useState([]);
  const [latestUpdates, setLatestUpdates] = useState([]);
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");

  const fetchResources = async (filters = {}) => {
    const headers = user
      ? { Authorization: `Bearer ${user.token}` }
      : undefined;

    const res = await axios.get(`${API}/resources/`, {
      params: filters,
      headers
    });
    setResources(res.data);
  };

  const fetchLatestUpdates = async () => {
    if (!user) return;
    try {
      const res = await axios.get(`${API}/updates/latest`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setLatestUpdates(res.data);
    } catch (e) {
      console.error("latest updates error", e?.response?.data || e.message);
    }
  };

  useEffect(() => {
    fetchResources();
    fetchLatestUpdates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    const params = {};
    if (type) params.type = type;
    if (search) params.search = search;
    fetchResources(params);
  };

  // user ने portal खोल लिया → उसके लिए new badge हट जाए
  const markSeen = async (id) => {
    if (!user) return;
    try {
      await axios.post(
        `${API}/resources/${id}/mark-seen`,
        {},
        {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        }
      );
      fetchResources({ type, search });
      fetchLatestUpdates();
    } catch (e) {
      console.error("markSeen failed", e?.response?.data || e.message);
    }
  };

  return (
    <div  style={{
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "16px"
    }}>
      <header style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "8px" }}>
          All Government Services in One Place
        </h1>
        <p style={{ color: "#4b5563" }}>
          सरकारी वेबसाइटें, योजनाएँ, नौकरियाँ और छात्रवृत्ति – सब कुछ एक ही पोर्टल में।
        </p>
      </header>

      {/* Latest 20 updates section */}
      {latestUpdates.length > 0 && (
        <section
          style={{
            marginBottom: "20px",
            // padding: "14px 16px",
            padding: "clamp(12px, 3vw, 16px)",

            borderRadius: "10px",
            backgroundColor: "white",
            boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
            border: "1px solid #e5e7eb"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "8px"
            }}
          >
            <h2
              style={{
                fontSize: "18px",
                fontWeight: 600,
                color: "#111827"
              }}
            >
              Latest Government Updates
            </h2>
            <span style={{ fontSize: "12px", color: "#6b7280" }}>
              Top {latestUpdates.length} updates from all portals
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "10px"
            }}
          >
            {latestUpdates.map((u) => (
              <div
                key={u.id}
                style={{
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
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
                      marginBottom: "4px"
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        padding: "2px 8px",
                        borderRadius: "999px",
                        backgroundColor: "#111827",
                        color: "white",
                        textTransform: "uppercase"
                      }}
                    >
                      {u.resourceType || "PORTAL"}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#6b7280"
                      }}
                    >
                      {u.publishedAt
                        ? format(new Date(u.publishedAt), "dd MMM yyyy")
                        : ""}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      marginBottom: "4px"
                    }}
                  >
                    {u.title}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#4b5563",
                      marginBottom: "4px"
                    }}
                  >
                    {u.resourceTitle}
                  </div>
                </div>
                <div>
                  {u.link && (
                    <a
                      href={u.link}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontSize: "12px",
                        color: "#2563eb",
                        textDecoration: "none",
                        fontWeight: 500
                      }}
                    >
                      Open notification
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filters + main portal cards */}
      <form
        onSubmit={handleFilter}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px",
          padding: "12px",
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)"
        }}
      >
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{
            padding: "8px 10px",
            borderRadius: "6px",
            border: "1px solid #d1d5db",
            minWidth: "150px"
          }}
        >
          <option value="">All Types</option>
          <option value="website">Government Website</option>
          <option value="scheme">Scheme</option>
          <option value="job">Job</option>
          <option value="scholarship">Scholarship</option>
        </select>

        <input
          placeholder="Search by title (e.g. PM Kisan, SSC)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            minWidth: "200px",
            padding: "8px 10px",
            borderRadius: "6px",
            border: "1px solid #d1d5db"
          }}
        />
        <button
          type="submit"
          style={{
  padding: "10px 16px",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#2563eb",
  color: "white",
  cursor: "pointer",
  fontWeight: 500,
  width: "100%",
  maxWidth: "160px"
}}

        >
          Apply
        </button>
      </form>

      {resources.length === 0 ? (
        <p style={{ color: "#6b7280" }}>
          अभी कोई डेटा नहीं है। Admin panel से resources जोड़ें।
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px"
          }}
        >
          {resources.map((r) => (
            <div
              key={r._id}
              style={{
                backgroundColor: "white",
                borderRadius: "10px",
               padding: "clamp(12px, 3vw, 16px)",

                boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative"
              }}
            >
              {/* Corner badge: इस user के लिए कितने नए updates pending हैं */}
              {r.hasNew && (r.newCountForUser || 0) > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "-6px",
                    right: "-6px",
                    backgroundColor: "#ef4444",
                    color: "white",
                    borderRadius: "999px",
                    padding: "4px 8px",
                    fontSize: "12px",
                    fontWeight: 600,
                    boxShadow: "0 1px 2px rgba(0,0,0,0.25)"
                  }}
                >
                  {r.newCountForUser}
                </div>
              )}

              <div>
                <div
                  style={{
                    display: "inline-block",
                    padding: "2px 8px",
                    borderRadius: "999px",
                    fontSize: "12px",
                    color: "white",
                    backgroundColor: badgeColor(r.type),
                    marginBottom: "8px"
                  }}
                >
                  {r.type.toUpperCase()}
                </div>
                <h2
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    marginBottom: "4px"
                  }}
                >
                  {r.title}
                </h2>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#4b5563",
                    marginBottom: "8px"
                  }}
                >
                  {r.description}
                </p>
              </div>

              <div>
                {r.url && (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => markSeen(r._id)}
                    style={{
                      display: "inline-block",
                      marginTop: "8px",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      backgroundColor: "#16a34a",
                      color: "white",
                      textDecoration: "none",
                      fontSize: "14px"
                    }}
                  >
                    Open Official Site
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PortalPage;
