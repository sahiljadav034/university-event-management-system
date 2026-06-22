
import Registration from "../models/Registration.js";
import User from "../models/User.js";
import Event from "../models/Event.js";



export const registerForEvent = async (req, res) => {
  try {
    const { userId, eventId } = req.body;

    const existingRegistration =
      await Registration.findOne({
        user: userId,
        event: eventId,
      });

    if (existingRegistration) {
      return res.status(400).json({
        message: "Already registered for this event",
      });
    }

    const registration =
      await Registration.create({
        user: userId,
        event: eventId,
      });

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate("user", "name email")
      .populate("event", "title date");

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getUserRegistrations = async (req, res) => {
  try {
    const { userId } = req.params;

    const registrations = await Registration.find({
      user: userId,
    }).populate(
      "event",
      "title description date venue organizer"
    );

    res.status(200).json(registrations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const cancelRegistration = async (req, res) => {
  try {
    const { registrationId } = req.params;

    const registration =
      await Registration.findByIdAndDelete(
        registrationId
      );

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    res.status(200).json({
      message: "Registration cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};