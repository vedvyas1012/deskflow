const SLA_MINUTES = {
  urgent: 60,
  high: 240,
  medium: 1440,
  low: 4320,
};

function attachDerivedFields(ticketDoc) {
  const ticket = ticketDoc.toObject ? ticketDoc.toObject() : { ...ticketDoc };
  const now = Date.now();
  const created = new Date(ticket.createdAt).getTime();
  const resolved = ticket.resolvedAt ? new Date(ticket.resolvedAt).getTime() : null;
  const isSettled = (ticket.status === "resolved" || ticket.status === "closed") && resolved;

  const endTime = isSettled ? resolved : now;
  ticket.ageMinutes = Math.floor((endTime - created) / 60000);

  const slaCutoff = SLA_MINUTES[ticket.priority] * 60000;
  ticket.slaBreached = isSettled
    ? resolved - created > slaCutoff
    : now - created > slaCutoff;

  return ticket;
}

module.exports = { SLA_MINUTES, attachDerivedFields };
