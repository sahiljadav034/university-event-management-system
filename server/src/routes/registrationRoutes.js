import express from "express";

import {
  registerForEvent,
  getAllRegistrations,
  getUserRegistrations,
  cancelRegistration,
} from "../controllers/registrationController.js";

const router = express.Router();

router.get("/", getAllRegistrations);

router.get(
  "/user/:userId",
  getUserRegistrations
);

router.post("/", registerForEvent);

router.delete(
  "/:registrationId",
  cancelRegistration
);



export default router;