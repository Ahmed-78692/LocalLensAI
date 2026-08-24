const express = require('express');
const Business = require('../models/Business');
const auth = require('../middleware/auth');
const aiService = require('../services/aiService');

const router = express.Router();

// Get business analysis
router.post('/analysis/:businessId', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ _id: req.params.businessId, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    const language = req.body.language || req.user.preferredLanguage || 'english';
    const analysis = await aiService.generateBusinessAnalysis(business, language);
    res.json(analysis);
  } catch (error) {
    console.error('AI Analysis Error:', error);
    res.status(500).json({ error: 'Failed to generate analysis. Please try again.' });
  }
});

// Get SWOT analysis
router.post('/swot/:businessId', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ _id: req.params.businessId, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    const language = req.body.language || req.user.preferredLanguage || 'english';
    const swot = await aiService.generateSWOT(business, language);
    res.json(swot);
  } catch (error) {
    console.error('SWOT Error:', error);
    res.status(500).json({ error: 'Failed to generate SWOT analysis. Please try again.' });
  }
});

// Get competitor analysis
router.post('/competitors/:businessId', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ _id: req.params.businessId, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    const language = req.body.language || req.user.preferredLanguage || 'english';
    const analysis = await aiService.generateCompetitorAnalysis(business, language);
    res.json(analysis);
  } catch (error) {
    console.error('Competitor Analysis Error:', error);
    res.status(500).json({ error: 'Failed to generate competitor analysis. Please try again.' });
  }
});

// Get marketing ideas
router.post('/marketing/:businessId', auth, async (req, res) => {
  try {
    const business = await Business.findOne({ _id: req.params.businessId, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    const language = req.body.language || req.user.preferredLanguage || 'english';
    const ideas = await aiService.generateMarketingIdeas(business, language);
    res.json(ideas);
  } catch (error) {
    console.error('Marketing Ideas Error:', error);
    res.status(500).json({ error: 'Failed to generate marketing ideas. Please try again.' });
  }
});

// AI Chat
router.post('/chat/:businessId', auth, async (req, res) => {
  try {
    const { message, language } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const business = await Business.findOne({ _id: req.params.businessId, owner: req.user._id });
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }

    const lang = language || req.user.preferredLanguage || 'english';
    const reply = await aiService.chatWithAssistant(business, message, lang);
    res.json({ reply });
  } catch (error) {
    console.error('Chat Error:', error);
    res.status(500).json({ error: 'Failed to get response. Please try again.' });
  }
});

module.exports = router;
