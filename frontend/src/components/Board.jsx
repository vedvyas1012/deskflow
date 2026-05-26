import Column from "./Column";

const STATUSES = ["open", "in_progress", "resolved", "closed"];

export default function Board({ tickets, onMove, onDelete }) {
  return (
    <div className="board">
      {STATUSES.map((status) => (
        <Column
          key={status}
          status={status}
          tickets={tickets.filter((t) => t.status === status)}
          onMove={onMove}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
