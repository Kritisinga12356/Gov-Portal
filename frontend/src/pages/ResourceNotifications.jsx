// frontend/src/pages/ResourceNotifications.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import "./ResourceCard.css";

export default function ResourceNotifications({ resourceId }) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    axios
      .get(`/api/notifications?resource=${resourceId}`)
      .then((res) => setNotifications(res.data))
      .catch(console.error);
  }, [resourceId]);

  return (
    <div>
      <h2>Latest updates</h2>
      <ul>
        {notifications.map((n) => (
          <li key={n._id}>
            <a href={n.link} target="_blank" rel="noreferrer">
              {n.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
