const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth');
const Regulation = require('../models/Regulation');

const router = express.Router();

// Get all regulations (public)
router.get('/', async (req, res) => {
  try {
    const regulations = await Regulation.findAll({
      order: [['created_at', 'ASC']],
    });
    res.json(regulations);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get regulation by ID (public)
router.get('/:id', async (req, res) => {
  try {
    const regulation = await Regulation.findByPk(req.params.id);
    if (!regulation) {
      return res.status(404).json({ message: 'Regulation not found' });
    }
    res.json(regulation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new regulation (admin only)
router.post('/', authenticateToken, authorizeAdmin, [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const regulation = await Regulation.create(req.body);
    res.status(201).json(regulation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update regulation (admin only)
router.put('/:id', authenticateToken, authorizeAdmin, [
  body('title').optional().notEmpty().withMessage('Title cannot be empty'),
  body('content').optional().notEmpty().withMessage('Content cannot be empty'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const regulation = await Regulation.findByPk(req.params.id);
    if (!regulation) {
      return res.status(404).json({ message: 'Regulation not found' });
    }

    await regulation.update(req.body);
    res.json(regulation);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete regulation (admin only)
router.delete('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const regulation = await Regulation.findByPk(req.params.id);
    if (!regulation) {
      return res.status(404).json({ message: 'Regulation not found' });
    }

    await regulation.destroy();
    res.json({ message: 'Regulation deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
