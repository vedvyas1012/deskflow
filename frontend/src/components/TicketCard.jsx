import { useState } from "react";

const STATUS_ORDER = ["open", "in_progress", "resolved", "closed"];

function formatAge(minutes, status, resolvedAt) {
  const label = minutes < 60
    ? `${minutes}m`
    : minutes < 1440
    ? `${Math.floor(minutes / 60)}h ${minutes % 60}m`
    : `${Math.floor(minutes / 1440)}d ${Math.floor((minutes % 1440) / 60)}h`;

  return (status === "resolved" || status === "closed") && resolvedAt
    ? `Resolved in ${label}`
    : label;
}

export default function TicketCard({ ticket, onMove, onDelete }) {
  const [flashing, setFlashing] = useState(false);

  const idx = STATUS_ORDER.indexOf(ticket.status);
  const canBack = idx > 0;
  const canForward = idx < STATUS_ORDER.length - 1;

  async function handleMove(direction) {
    const newStatus = direction === "forward"
      ? STATUS_ORDER[idx + 1]
      : STATUS_ORDER[idx - 1];

    try {
      await onMove(ticket._id, newStatus);
    } catch (err) {
      setFlashing(true);
      setTimeout(() => setFlashing(false), 600);
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Delete ticket "${ticket.subject}"?`)) return;
    onDelete(ticket._id);
  }

  const ageLabel = formatAge(ticket.ageMinutes, ticket.status, ticket.resolvedAt);

  return (
    <div className={`ticket-card${ticket.slaBreached ? " breached" : ""}${flashing ? " flash-error" : ""}`}>
      <p className="ticket-subject" title={ticket.subject}>
        {ticket.subject.length > 60
          ? ticket.subject.slice(0, 57) + "…"
          : ticket.subject}
      </p>
      <div className="ticket-meta">
        <span className={`priority-badge ${ticket.priority}`}>{ticket.priority}</span>
        {ticket.slaBreached && <span className="sla-badge">SLA BREACHED</span>}
      </div>
      <p className="ticket-age">{ageLabel}</p>
      <p className="ticket-email">{ticket.customerEmail}</p>
      <div className="card-actions">
        <button
          className="btn btn-ghost"
          disabled={!canBack}
          onClick={() => handleMove("back")}
          title="Move back"
        >
          ← Back
        </button>
        <button
          className="btn btn-primary"
          disabled={!canForward}
          onClick={() => handleMove("forward")}
          title="Move forward"
        >
          Forward →
        </button>
        <button className="card-delete" onClick={handleDelete} title="Delete">×</button>
      </div>
    </div>
  );
}
