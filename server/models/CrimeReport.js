const mongoose = require('mongoose');

const crimeReportSchema = new mongoose.Schema(
  {
    report_id: {
      type: String,
      required: true,
      unique: true,
    },
    crime_type: {
      type: String,
      required: true,
    },
    severity: {
      type: String,
      enum: ['low', 'medium', 'high'],
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'investigating', 'closed'],
      required: true,
      default: 'open',
    },
    tags: [
      {
        type: String,
      },
    ],
    location: {
      zone: {
        type: String,
        required: true,
      },
      area: {
        type: String,
        required: true,
      },
      address: {
        type: String,
        default: '',
      },
      coordinates: {
        lat: {
          type: Number,
          required: true,
        },
        lng: {
          type: Number,
          required: true,
        },
      },
    },
    reported_at: {
      type: Date,
      required: true,
      default: Date.now,
    },
    resolved_at: {
      type: Date,
    },
    officers_assigned: [
      {
        type: String,
      },
    ],
    evidence: [
      {
        type: {
          type: String,
          required: true,
        },
        description: {
          type: String,
          required: true,
        },
        collected: {
          type: Boolean,
          default: false,
        },
      },
    ],
    stats: {
      updates_count: {
        type: Number,
        default: 0,
      },
      evidence_count: {
        type: Number,
        default: 0,
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CrimeReport', crimeReportSchema);
