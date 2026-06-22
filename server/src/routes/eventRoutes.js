import express from "express";
import {
  createEvent,
  getEvents,
  getEventById,
  deleteEvent,
  updateEvent,
} from "../controllers/eventController.js";

const router = express.Router();

// Create event
router.post("/", createEvent);

// Get all events
router.get("/", getEvents);

// Get single event
router.get("/:id", getEventById);

// Delete event
router.delete("/:id", deleteEvent);

// Update event
router.put("/:id", updateEvent);



export default router;