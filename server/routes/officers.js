const express = require('express');
const router = express.Router();
const Officer = require('../models/Officer');

// GET /api/officers - Fetch all officers
router.get('/', async (req, res) => {
  try {
    const officers = await Officer.find();
    res.json({
      success: true,
      count: officers.length,
      data: officers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching officers',
      error: error.message,
    });
  }
});

// GET /api/officers/:id - Fetch one officer by officer_id
router.get('/:id', async (req, res) => {
  try {
    const officer = await Officer.findOne({ officer_id: req.params.id });
    
    if (!officer) {
      return res.status(404).json({
        success: false,
        message: 'Officer not found',
      });
    }
    
    res.json({
      success: true,
      data: officer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching officer',
      error: error.message,
    });
  }
});

// POST /api/officers - Create a new officer
router.post('/', async (req, res) => {
  try {
    const newOfficer = new Officer(req.body);
    const savedOfficer = await newOfficer.save();
    
    res.status(201).json({
      success: true,
      message: 'Officer created successfully',
      data: savedOfficer,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating officer',
      error: error.message,
    });
  }
});

// PUT /api/officers/:id - Update officer
router.put('/:id', async (req, res) => {
  try {
    const updatedOfficer = await Officer.findOneAndUpdate(
      { officer_id: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updatedOfficer) {
      return res.status(404).json({
        success: false,
        message: 'Officer not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Officer updated successfully',
      data: updatedOfficer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating officer',
      error: error.message,
    });
  }
});

// DELETE /api/officers/:id - Delete an officer
router.delete('/:id', async (req, res) => {
  try {
    const deletedOfficer = await Officer.findOneAndDelete({
      officer_id: req.params.id,
    });
    
    if (!deletedOfficer) {
      return res.status(404).json({
        success: false,
        message: 'Officer not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Officer deleted successfully',
      data: deletedOfficer,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting officer',
      error: error.message,
    });
  }
});

module.exports = router;
