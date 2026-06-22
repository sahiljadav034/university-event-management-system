import express from "express";

import {
  createCompletedEvent,
  getCompletedEvents,
  deleteCompletedEvent,
} from "../controllers/completedEventController.js";

const router = express.Router();

// Get all completed events
router.get(
  "/",
  getCompletedEvents
);

// Create completed event
router.post(
  "/",
  createCompletedEvent
);

router.delete("/:id", deleteCompletedEvent);

export default router;