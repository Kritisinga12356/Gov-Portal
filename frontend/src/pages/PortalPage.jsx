import { useContext, useEffect, useState } from "react";
import { format } from "date-fns";
import { AuthContext } from "../context/AuthContext.jsx";
import api from "../api/axios";

// ---------- Badge Color ----------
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

  // ---------- Fetch Resources ----------
  const fetchResources = async (filters = {}) => {
    try {
      const res = await api.get("/resources", {
        params: filters
      });
      setResources(res.data);
    } catch (err) {
      console.error(
        "fetchResources error:",
        err?.response?.data || err.message
      );
    }
  };

  // ---------- Fetch Latest Updates ----------
  const fetchLatestUpdates = async () => {
    try {
      const res = await api.get("/updates/latest");
      setLatestUpdates(res.data);
    } catch (err) {
      console.error(
        "fetchLatestUpdates error:",
        err?.response?.data || err.message
      );
    }
  };

  useEffect(() => {
    fetchResources();
    fetchLatestUpdates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Filter ----------
  const handleFilter = (e) => {
    e.preventDefault();
    const params = {};
    if (type) params.type = type;
    if (search) params.search = search;
    fetchResources(params);
  };

  // ---------- Mark Seen ----------
  const markSeen = async (id) => {
    try {
      await api.post(`/resources/${id}/mark-seen`);
      fetchResources({ type, search });
      fetchLatestUpdates();
    } catch (err) {
      console.error("markSeen error:", err?.response?.data || err.message);
    }
  };

  return (
    <div>
      <header style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "8px" }}>
          All Government Services in One Place
        </h1>
        <p style={{ color: "#4b5563" }}>
          सरकारी वेबसाइटें, योजनाएँ, नौकरियाँ और छात्रवृत्ति – सब कुछ एक ही
          पोर्टल में।
        </p>
      </header>

      {/* Latest Updates */}
      {latestUpdates.length > 0 && (
        <section
          style={{
            marginBottom: "20px",
            padding: "14px 16px",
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
                key={u._id}
                style={{
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#f9fafb"
                }}
              >
                <div style={{ fontSize: "13px", fontWeight: 600 }}>
                  {u.title}
                </div>
                <div style={{ fontSize: "12px", color: "#6b7280" }}>
                  {u.publishedAt
                    ? format(new Date(u.publishedAt), "dd MMM yyyy")
                    : ""}
                </div>
                {u.link && (
                  <a
                    href={u.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-block",
                      marginTop: "6px",
                      fontSize: "12px",
                      color: "#2563eb"
                    }}
                  >
                    Open notification
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Filters */}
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
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#2563eb",
            color: "white",
            cursor: "pointer",
            fontWeight: 500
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
                padding: "16px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                position: "relative"
              }}
            >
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
                    fontWeight: 600
                  }}
                >
                  {r.newCountForUser}
                </div>
              )}

              <span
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
              </span>

              <h2 style={{ fontSize: "18px", fontWeight: 600 }}>
                {r.title}
              </h2>

              <p style={{ fontSize: "14px", color: "#4b5563" }}>
                {r.description}
              </p>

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
          ))}
        </div>
      )}
    </div>
  );
};

export default PortalPage;
