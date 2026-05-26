const mongoose = require("mongoose");

function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(404).json({ error: "Ticket not found" });
  }
  next();
}

function validateCreateTicket(req, res, next) {
  const { subject, description, customerEmail, priority } = req.body;
  const errors = [];

  if (!subject || typeof subject !== "string" || subject.trim().length === 0) {
    errors.push({ field: "subject", message: "Subject is required" });
  } else if (subject.trim().length > 200) {
    errors.push({ field: "subject", message: "Subject must be 200 characters or fewer" });
  }

  if (!description || typeof description !== "string" || description.trim().length === 0) {
    errors.push({ field: "description", message: "Description is required" });
  }

  if (!customerEmail || typeof customerEmail !== "string") {
    errors.push({ field: "customerEmail", message: "Customer email is required" });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
    errors.push({ field: "customerEmail", message: "Invalid email address" });
  }

  const validPriorities = ["low", "medium", "high", "urgent"];
  if (!priority) {
    errors.push({ field: "priority", message: "Priority is required" });
  } else if (!validPriorities.includes(priority)) {
    errors.push({ field: "priority", message: "Priority must be low, medium, high, or urgent" });
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }
  next();
}

module.exports = { validateObjectId, validateCreateTicket };
