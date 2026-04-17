const express = require('express');
const router = express.Router();
const CrimeReport = require('../models/CrimeReport');

// GET /api/crimes - Fetch all crime reports
router.get('/', async (req, res) => {
  try {
    const crimes = await CrimeReport.find();
    res.json({
      success: true,
      count: crimes.length,
      data: crimes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching crime reports',
      error: error.message,
    });
  }
});

// GET /api/crimes/:id - Fetch one crime report by report_id
router.get('/:id', async (req, res) => {
  try {
    const crime = await CrimeReport.findOne({ report_id: req.params.id });
    
    if (!crime) {
      return res.status(404).json({
        success: false,
        message: 'Crime report not found',
      });
    }
    
    res.json({
      success: true,
      data: crime,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching crime report',
      error: error.message,
    });
  }
});

// POST /api/crimes - Insert a new crime report
router.post('/', async (req, res) => {
  try {
    const newCrime = new CrimeReport(req.body);
    const savedCrime = await newCrime.save();
    
    res.status(201).json({
      success: true,
      message: 'Crime report created successfully',
      data: savedCrime,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating crime report',
      error: error.message,
    });
  }
});

// PUT /api/crimes/:id/status - Update status and timestamp
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required',
      });
    }
    
    const updatedCrime = await CrimeReport.findOneAndUpdate(
      { report_id: req.params.id },
      {
        $set: { status },
        $currentDate: { updated_at: true },
      },
      { new: true }
    );
    
    if (!updatedCrime) {
      return res.status(404).json({
        success: false,
        message: 'Crime report not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Crime report status updated successfully',
      data: updatedCrime,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating crime report status',
      error: error.message,
    });
  }
});

// PUT /api/crimes/:id/evidence - Add evidence and update stats
router.put('/:id/evidence', async (req, res) => {
  try {
    const { evidence } = req.body;
    
    if (!evidence) {
      return res.status(400).json({
        success: false,
        message: 'Evidence object is required',
      });
    }
    
    const updatedCrime = await CrimeReport.findOneAndUpdate(
      { report_id: req.params.id },
      {
        $push: { evidence },
        $inc: { 'stats.evidence_count': 1 },
      },
      { new: true }
    );
    
    if (!updatedCrime) {
      return res.status(404).json({
        success: false,
        message: 'Crime report not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Evidence added successfully',
      data: updatedCrime,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding evidence',
      error: error.message,
    });
  }
});

// PUT /api/crimes/:id/officer - Add officer to assigned officers
router.put('/:id/officer', async (req, res) => {
  try {
    const { officer_id } = req.body;
    
    if (!officer_id) {
      return res.status(400).json({
        success: false,
        message: 'Officer ID is required',
      });
    }
    
    const updatedCrime = await CrimeReport.findOneAndUpdate(
      { report_id: req.params.id },
      {
        $addToSet: { officers_assigned: officer_id },
      },
      { new: true }
    );
    
    if (!updatedCrime) {
      return res.status(404).json({
        success: false,
        message: 'Crime report not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Officer assigned successfully',
      data: updatedCrime,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error assigning officer',
      error: error.message,
    });
  }
});

// DELETE /api/crimes/:id - Delete a crime report
router.delete('/:id', async (req, res) => {
  try {
    const deletedCrime = await CrimeReport.findOneAndDelete({
      report_id: req.params.id,
    });
    
    if (!deletedCrime) {
      return res.status(404).json({
        success: false,
        message: 'Crime report not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Crime report deleted successfully',
      data: deletedCrime,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting crime report',
      error: error.message,
    });
  }
});

module.exports = router;
