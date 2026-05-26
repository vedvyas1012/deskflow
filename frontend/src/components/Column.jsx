import TicketCard from "./TicketCard";

const COLUMN_LABELS = {
  open: "Open",
  in_progress: "In Progress",
  resolved: "Resolved",
  closed: "Closed",
};

export default function Column({ status, tickets, onMove, onDelete }) {
  return (
    <div className="column">
      <div className="column-header">
        <h2>{COLUMN_LABELS[status]}</h2>
        <span className="column-count">{tickets.length}</span>
      </div>
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket._id}
          ticket={ticket}
          onMove={onMove}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
