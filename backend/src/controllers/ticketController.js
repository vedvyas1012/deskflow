const Ticket = require("../models/Ticket");
const { attachDerivedFields, SLA_MINUTES } = require("../utils/sla");
const { canTransition, applyTransitionSideEffects } = require("../utils/transitions");

async function createTicket(req, res, next) {
  try {
    const { subject, description, customerEmail, priority } = req.body;
    const ticket = await Ticket.create({ subject: subject.trim(), description: description.trim(), customerEmail: customerEmail.trim().toLowerCase(), priority });
    res.status(201).json(attachDerivedFields(ticket));
  } catch (err) {
    next(err);
  }
}

async function listTickets(req, res, next) {
  try {
    const { status, priority, breached } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
    let result = tickets.map(attachDerivedFields);

    if (breached === "true") {
      result = result.filter((t) => t.slaBreached);
    }

    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function updateTicket(req, res, next) {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });

    const { status, subject, description, priority } = req.body;

    if (status !== undefined) {
      if (!canTransition(ticket.status, status)) {
        return res.status(400).json({ error: `Invalid transition: ${ticket.status} → ${status}` });
      }
      applyTransitionSideEffects(ticket, status);
    }

    if (subject !== undefined) ticket.subject = subject.trim();
    if (description !== undefined) ticket.description = description.trim();
    if (priority !== undefined) {
      const validPriorities = ["low", "medium", "high", "urgent"];
      if (!validPriorities.includes(priority)) {
        return res.status(400).json({ error: "Priority must be low, medium, high, or urgent" });
      }
      ticket.priority = priority;
    }

    await ticket.save();
    res.json(attachDerivedFields(ticket));
  } catch (err) {
    next(err);
  }
}

async function deleteTicket(req, res, next) {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ error: "Ticket not found" });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

async function getStats(req, res, next) {
  try {
    const allTickets = await Ticket.find({});
    const now = Date.now();

    const byStatus = { open: 0, in_progress: 0, resolved: 0, closed: 0 };
    const byPriority = { low: 0, medium: 0, high: 0, urgent: 0 };
    let breachedOpenCount = 0;

    for (const t of allTickets) {
      byStatus[t.status] = (byStatus[t.status] || 0) + 1;
      byPriority[t.priority] = (byPriority[t.priority] || 0) + 1;

      if (t.status === "open" || t.status === "in_progress") {
        const age = now - new Date(t.createdAt).getTime();
        if (age > SLA_MINUTES[t.priority] * 60000) breachedOpenCount++;
      }
    }

    res.json({ byStatus, byPriority, breachedOpenCount });
  } catch (err) {
    next(err);
  }
}

module.exports = { createTicket, listTickets, updateTicket, deleteTicket, getStats };
