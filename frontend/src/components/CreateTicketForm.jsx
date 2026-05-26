import { useState } from "react";
import { createTicket } from "../api";

const EMPTY = { subject: "", description: "", customerEmail: "", priority: "medium" };

export default function CreateTicketForm({ onClose, onCreated }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate() {
    const e = {};
    if (!form.subject.trim()) e.subject = "Subject is required";
    else if (form.subject.trim().length > 200) e.subject = "Max 200 characters";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.customerEmail.trim()) e.customerEmail = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.customerEmail.trim()))
      e.customerEmail = "Invalid email";
    if (!form.priority) e.priority = "Priority is required";
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }

    setSubmitting(true);
    try {
      const res = await createTicket(form);
      onCreated(res.data);
      onClose();
    } catch (err) {
      const details = err.response?.data?.details;
      if (details) {
        const map = {};
        details.forEach((d) => { map[d.field] = d.message; });
        setErrors(map);
      } else {
        setErrors({ _form: err.response?.data?.error || "Failed to create ticket" });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2>New Ticket</h2>
        {errors._form && <p className="field-error">{errors._form}</p>}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label>Subject</label>
            <input
              type="text"
              value={form.subject}
              onChange={(e) => set("subject", e.target.value)}
              className={errors.subject ? "has-error" : ""}
              placeholder="Brief description of the issue"
            />
            {errors.subject && <p className="field-error">{errors.subject}</p>}
          </div>
          <div className="form-field">
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              className={errors.description ? "has-error" : ""}
              placeholder="Full details"
            />
            {errors.description && <p className="field-error">{errors.description}</p>}
          </div>
          <div className="form-field">
            <label>Customer Email</label>
            <input
              type="email"
              value={form.customerEmail}
              onChange={(e) => set("customerEmail", e.target.value)}
              className={errors.customerEmail ? "has-error" : ""}
              placeholder="customer@example.com"
            />
            {errors.customerEmail && <p className="field-error">{errors.customerEmail}</p>}
          </div>
          <div className="form-field">
            <label>Priority</label>
            <select
              value={form.priority}
              onChange={(e) => set("priority", e.target.value)}
              className={errors.priority ? "has-error" : ""}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
            {errors.priority && <p className="field-error">{errors.priority}</p>}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Creating…" : "Create Ticket"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
