
const mongoose = require("mongoose");

const trafficSchema = new mongoose.Schema(
  {
    roadName: {
      type: String,
      required: true
    },

    zone: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low"
    },

    vehicleCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Traffic", trafficSchema);
