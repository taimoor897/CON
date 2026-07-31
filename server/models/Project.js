import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    client: {
      type: String,
      required: true,
    },

    // Client WhatsApp number
    clientPhone: {
      type: String,
      required: true,
    },

    location: String,

    description: String,

    budget: {
      type: Number,
      default: 0,
    },

    progress: {
      type: Number,
      default: 0,
    },

    photos: [
      {
        type: String,
      }
    ],

    status: {
      type: String,
      enum: [
        "Planning",
        "In Progress",
        "Completed",
        "On Hold",
      ],
      default: "Planning",
    },

    startDate: Date,

    endDate: Date,

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);