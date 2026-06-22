import mongoose from "mongoose";

const completedEventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    winnerName: {
      type: String,
      required: true,
    },

    participantsCount: {
      type: Number,
      required: true,
    },

    eventType: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true },
);

const CompletedEvent = mongoose.model("CompletedEvent", completedEventSchema);

export default CompletedEvent;
