const mongoose = require('mongoose');

const zoneSchema = new mongoose.Schema(
  {
    zone_name: {
      type: String,
      required: true,
      unique: true,
    },
    population: {
      type: Number,
      required: true,
    },
    patrol_units: {
      type: Number,
      required: true,
    },
    high_risk_areas: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Zone', zoneSchema);
