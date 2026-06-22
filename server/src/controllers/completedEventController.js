import CompletedEvent from "../models/CompletedEvent.js";

// Create Completed Event
export const createCompletedEvent =
  async (req, res) => {
    try {
      const {
        title,
        description,
        image,
        winnerName,
        participantsCount,
        eventType,
        date,
      } = req.body;

      const completedEvent =
        await CompletedEvent.create({
          title,
          description,
          image,
          winnerName, 
          eventType,
          participantsCount,
          date,
        });

      res.status(201).json(
        completedEvent
      );
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

// Get All Completed Events
export const getCompletedEvents =
  async (req, res) => {
    try {
      const completedEvents =
        await CompletedEvent.find()
          .sort({ date: -1 });

      res.status(200).json(
        completedEvents
      );
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

  export const deleteCompletedEvent = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const completedEvent =
      await CompletedEvent.findByIdAndDelete(id);

    if (!completedEvent) {
      return res.status(404).json({
        message:
          "Completed event not found",
      });
    }

    res.status(200).json({
      message:
        "Completed event deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};