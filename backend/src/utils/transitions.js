const ALLOWED = {
  open: { forward: "in_progress", back: null },
  in_progress: { forward: "resolved", back: "open" },
  resolved: { forward: "closed", back: "in_progress" },
  closed: { forward: null, back: "resolved" },
};

function canTransition(from, to) {
  const allowed = ALLOWED[from];
  return allowed && (allowed.forward === to || allowed.back === to);
}

function applyTransitionSideEffects(ticket, newStatus) {
  if (newStatus === "resolved") {
    ticket.resolvedAt = new Date();
  } else if (newStatus === "in_progress" && ticket.status === "resolved") {
    ticket.resolvedAt = null;
  }
  ticket.status = newStatus;
}

module.exports = { canTransition, applyTransitionSideEffects };
