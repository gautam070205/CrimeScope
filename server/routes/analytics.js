const express = require('express');
const router = express.Router();
const CrimeReport = require('../models/CrimeReport');

// GET /api/analytics/by-zone - Crimes grouped by zone with count
router.get('/by-zone', async (req, res) => {
  try {
    const data = await CrimeReport.aggregate([
      {
        $group: {
          _id: '$location.zone',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          value: '$count',
        },
      },
    ]);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching zone analytics',
      error: error.message,
    });
  }
});

// GET /api/analytics/by-type - Crimes grouped by crime type with count
router.get('/by-type', async (req, res) => {
  try {
    const data = await CrimeReport.aggregate([
      {
        $group: {
          _id: '$crime_type',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          value: '$count',
        },
      },
    ]);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching crime type analytics',
      error: error.message,
    });
  }
});

// GET /api/analytics/evidence-stats - Evidence grouped by type with collected count
router.get('/evidence-stats', async (req, res) => {
  try {
    const data = await CrimeReport.aggregate([
      {
        $unwind: '$evidence',
      },
      {
        $group: {
          _id: '$evidence.type',
          total: { $sum: 1 },
          collected: {
            $sum: { $cond: ['$evidence.collected', 1, 0] },
          },
          pending: {
            $sum: { $cond: ['$evidence.collected', 0, 1] },
          },
        },
      },
      {
        $sort: { total: -1 },
      },
      {
        $project: {
          _id: 0,
          type: '$_id',
          total: 1,
          collected: 1,
          pending: 1,
        },
      },
    ]);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching evidence stats',
      error: error.message,
    });
  }
});

// GET /api/analytics/severity-avg - Average evidence count per severity level
router.get('/severity-avg', async (req, res) => {
  try {
    const data = await CrimeReport.aggregate([
      {
        $group: {
          _id: '$severity',
          avg_evidence: { $avg: '$stats.evidence_count' },
          total_crimes: { $sum: 1 },
          total_evidence: { $sum: '$stats.evidence_count' },
        },
      },
      {
        $sort: {
          _id: 1,
        },
      },
      {
        $project: {
          _id: 0,
          severity: '$_id',
          avg_evidence: { $round: ['$avg_evidence', 2] },
          total_crimes: 1,
          total_evidence: 1,
        },
      },
    ]);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching severity analytics',
      error: error.message,
    });
  }
});

module.exports = router;
