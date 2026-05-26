export default function Filters({ priority, breachedOnly, onChange }) {
  return (
    <div className="filters-bar">
      <label>
        Priority:
        <select
          value={priority}
          onChange={(e) => onChange({ priority: e.target.value })}
        >
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
      </label>
      <label>
        <input
          type="checkbox"
          checked={breachedOnly}
          onChange={(e) => onChange({ breachedOnly: e.target.checked })}
        />
        SLA breached only
      </label>
    </div>
  );
}
