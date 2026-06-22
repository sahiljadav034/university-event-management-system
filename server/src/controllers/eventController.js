import Event from "../models/Event.js";
import Registration from "../models/Registration.js";
// Create Event
export const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      venue,
      organizer,
    } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      venue,
      organizer,
    });

    res.status(201).json({
      message: "Event created successfully",
      event,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

export const getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });

    res.status(200).json(events);

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Update Event
export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      date,
      venue,
      organizer,
    } = req.body;

    const updatedEvent = await Event.findByIdAndUpdate(
      id,
      {
        title,
        description,
        date,
        venue,
        organizer,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedEvent) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event updated successfully",
      event: updatedEvent,
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Delete Event
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;

    // Delete all registrations for this event
    await Registration.deleteMany({
      event: id,
    });

    const event =
      await Event.findByIdAndDelete(id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

// Get Single Event
export const getEventById = async (req, res) => {
  try {
    const { id } = req.params;

    const event = await Event.findById(id);

    if (!event) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json(event);

  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};