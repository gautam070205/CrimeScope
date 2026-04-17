const mongoose = require('mongoose');

const officerSchema = new mongoose.Schema(
  {
    officer_id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    rank: {
      type: String,
      required: true,
    },
    zone: {
      type: String,
      required: true,
    },
    active_cases: [
      {
        type: String,
      },
    ],
    contact: {
      phone: {
        type: String,
        required: true,
      },
      email: {
        type: String,
        required: true,
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Officer', officerSchema);
