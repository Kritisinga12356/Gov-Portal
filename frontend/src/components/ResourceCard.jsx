// frontend/src/components/ResourceCard.jsx
import dayjs from "dayjs";

const isResourceNew = (lastUpdatedFromPortal) => {
  if (!lastUpdatedFromPortal) return false;
  const updated = dayjs(lastUpdatedFromPortal);
  return updated.isAfter(dayjs().subtract(1, "day"));
};

export default function ResourceCard({ resource }) {
  const isNew = isResourceNew(resource.lastUpdatedFromPortal);

  return (
    <div className="resource-card">
      <div className="resource-header">
        <h3>{resource.title}</h3>
        {isNew && <span className="badge badge-new">New</span>}
      </div>
      <p>{resource.description}</p>
      <a href={resource.url} target="_blank" rel="noreferrer">
        Open site
      </a>
    </div>
  );
}

