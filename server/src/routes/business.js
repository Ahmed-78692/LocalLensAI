const express = require('express');
const { body, validationResult } = require('express-validator');
const Business = require('../models/Business');
const auth = require('../middleware/auth');

const router = express.Router();

// Create business profile
router.post('/', auth, [
  body('name').trim().notEmpty().withMessage('Business name is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('location.city').notEmpty().withMessage('City is required'),
  body('location.area').notEmpty().withMessage('Area is required'),
  body('location.state').notEmpty().withMessage('State is required'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const business = new Business({
      ...req.body,
      owner: req.user._id
    });

    await business.save();
    res.status(201).json(business);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user's businesses
router.get('/', auth, async (req, res) => {
  try {
    const businesses = await Business.find({ owner: req.user._id });
    res.json(businesses);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single business
router.get('/:id', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ _id: req.params.id, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }
    res.json(business);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update business
router.put('/:id', auth, async (req, res) => {
  try {
    const business = await Business.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    res.json(business);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete business
router.delete('/:id', auth, async (req, res) => {
  try {
    const business = await Business.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }
    res.json({ message: 'Business deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Add competitor
router.post('/:id/competitors', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ _id: req.params.id, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    business.competitors.push(req.body);
    await business.save();
    res.status(201).json(business);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Remove competitor
router.delete('/:id/competitors/:competitorId', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ _id: req.params.id, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    business.competitors = business.competitors.filter(
      c => c._id.toString() !== req.params.competitorId
    );
    await business.save();
    res.json(business);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
