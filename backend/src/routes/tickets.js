const express = require("express");
const router = express.Router();
const { validateObjectId, validateCreateTicket } = require("../middleware/validate");
const {
  createTicket,
  listTickets,
  updateTicket,
  deleteTicket,
  getStats,
} = require("../controllers/ticketController");

router.get("/stats", getStats);
router.get("/", listTickets);
router.post("/", validateCreateTicket, createTicket);
router.patch("/:id", validateObjectId, updateTicket);
router.delete("/:id", validateObjectId, deleteTicket);

module.exports = router;
