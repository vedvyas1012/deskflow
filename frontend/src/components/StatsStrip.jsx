export default function StatsStrip({ stats }) {
  if (!stats) return null;
  const { byStatus, breachedOpenCount } = stats;

  return (
    <div className="stats-strip">
      <div className="stat-pill">
        <span className="stat-num">{byStatus.open}</span> Open
      </div>
      <div className="stat-pill">
        <span className="stat-num">{byStatus.in_progress}</span> In Progress
      </div>
      <div className="stat-pill">
        <span className="stat-num">{byStatus.resolved}</span> Resolved
      </div>
      <div className="stat-pill">
        <span className="stat-num">{byStatus.closed}</span> Closed
      </div>
      <div className="stat-pill breached">
        <span className="stat-num">{breachedOpenCount}</span> SLA Breached
      </div>
    </div>
  );
}
