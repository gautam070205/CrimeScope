const express = require('express');
const router = express.Router();
const Zone = require('../models/Zone');

// GET /api/zones - Fetch all zones
router.get('/', async (req, res) => {
  try {
    const zones = await Zone.find();
    res.json({
      success: true,
      count: zones.length,
      data: zones,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching zones',
      error: error.message,
    });
  }
});

// GET /api/zones/:id - Fetch one zone by zone_name
router.get('/:id', async (req, res) => {
  try {
    const zone = await Zone.findOne({ zone_name: req.params.id });
    
    if (!zone) {
      return res.status(404).json({
        success: false,
        message: 'Zone not found',
      });
    }
    
    res.json({
      success: true,
      data: zone,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching zone',
      error: error.message,
    });
  }
});

// POST /api/zones - Create a new zone
router.post('/', async (req, res) => {
  try {
    const newZone = new Zone(req.body);
    const savedZone = await newZone.save();
    
    res.status(201).json({
      success: true,
      message: 'Zone created successfully',
      data: savedZone,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating zone',
      error: error.message,
    });
  }
});

// PUT /api/zones/:id - Update zone
router.put('/:id', async (req, res) => {
  try {
    const updatedZone = await Zone.findOneAndUpdate(
      { zone_name: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updatedZone) {
      return res.status(404).json({
        success: false,
        message: 'Zone not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Zone updated successfully',
      data: updatedZone,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating zone',
      error: error.message,
    });
  }
});

// DELETE /api/zones/:id - Delete a zone
router.delete('/:id', async (req, res) => {
  try {
    const deletedZone = await Zone.findOneAndDelete({
      zone_name: req.params.id,
    });
    
    if (!deletedZone) {
      return res.status(404).json({
        success: false,
        message: 'Zone not found',
      });
    }
    
    res.json({
      success: true,
      message: 'Zone deleted successfully',
      data: deletedZone,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting zone',
      error: error.message,
    });
  }
});

module.exports = router;
