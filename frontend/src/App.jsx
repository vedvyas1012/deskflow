import { useState, useEffect, useCallback, useRef } from "react";
import { fetchTickets, fetchStats, updateTicket, deleteTicket } from "./api";
import Board from "./components/Board";
import StatsStrip from "./components/StatsStrip";
import Filters from "./components/Filters";
import CreateTicketForm from "./components/CreateTicketForm";

let toastId = 0;

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({ priority: "", breachedOnly: false });
  const [loading, setLoading] = useState(true);
  const [mutating, setMutating] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [toasts, setToasts] = useState([]);
  const timerRef = useRef(null);

  function addToast(message, type = "info") {
    const id = ++toastId;
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4000);
  }

  const loadAll = useCallback(async () => {
    try {
      const params = {};
      if (filters.priority) params.priority = filters.priority;
      if (filters.breachedOnly) params.breached = "true";
      const [tRes, sRes] = await Promise.all([fetchTickets(params), fetchStats()]);
      setTickets(tRes.data);
      setStats(sRes.data);
    } catch {
      addToast("Failed to load tickets. Is the server running?", "error");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    setLoading(true);
    loadAll();
  }, [loadAll]);

  // 30-second polling refresh
  useEffect(() => {
    timerRef.current = setInterval(loadAll, 30000);
    return () => clearInterval(timerRef.current);
  }, [loadAll]);

  async function handleMove(id, newStatus) {
    setMutating(true);
    try {
      const res = await updateTicket(id, { status: newStatus });
      setTickets((ts) => ts.map((t) => (t._id === id ? res.data : t)));
      // refresh stats non-blocking
      fetchStats().then((r) => setStats(r.data)).catch(() => {});
    } catch (err) {
      const msg = err.response?.data?.error || "Failed to move ticket";
      addToast(msg, "error");
      throw err; // let card flash
    } finally {
      setMutating(false);
    }
  }

  async function handleDelete(id) {
    setMutating(true);
    try {
      await deleteTicket(id);
      setTickets((ts) => ts.filter((t) => t._id !== id));
      fetchStats().then((r) => setStats(r.data)).catch(() => {});
    } catch {
      addToast("Failed to delete ticket", "error");
    } finally {
      setMutating(false);
    }
  }

  function handleTicketCreated(ticket) {
    setTickets((ts) => [ticket, ...ts]);
    fetchStats().then((r) => setStats(r.data)).catch(() => {});
  }

  function handleFilterChange(patch) {
    setFilters((f) => ({ ...f, ...patch }));
  }

  return (
    <>
      {/* Toasts */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type === "error" ? "error" : ""}`}>
            {t.message}
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="header">
        <h1>DeskFlow</h1>
        <div style={{ display: "flex", alignItems: "center" }}>
          {mutating && (
            <span className="mutation-indicator">
              <span className="spinner" /> Saving…
            </span>
          )}
          <button
            className="btn btn-primary"
            style={{ marginLeft: 12 }}
            onClick={() => setShowCreate(true)}
          >
            + New Ticket
          </button>
        </div>
      </header>

      <StatsStrip stats={stats} />
      <Filters
        priority={filters.priority}
        breachedOnly={filters.breachedOnly}
        onChange={handleFilterChange}
      />

      {loading ? (
        <div className="loading-overlay">
          <span className="spinner" /> Loading tickets…
        </div>
      ) : (
        <Board tickets={tickets} onMove={handleMove} onDelete={handleDelete} />
      )}

      {showCreate && (
        <CreateTicketForm
          onClose={() => setShowCreate(false)}
          onCreated={handleTicketCreated}
        />
      )}
    </>
  );
}
