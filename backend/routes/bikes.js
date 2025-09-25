const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Bike = require('../models/Bike');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/', [
  query('search').optional().trim(),
  query('brand').optional().trim(),
  query('model').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const filters = {};
    if (req.query.search) {
      filters.search = req.query.search;
    }
    if (req.query.brand) {
      filters.brand = req.query.brand;
    }
    if (req.query.model) {
      filters.model = req.query.model;
    }

    const bikes = await Bike.findAll(filters);
    res.json(bikes);
  } catch (error) {
    console.error('Error fetching bikes:', error);
    res.status(500).json({ error: 'Server error while fetching bikes' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid bike ID' });
    }

    const bike = await Bike.findById(parseInt(id));
    if (!bike) {
      return res.status(404).json({ error: 'Bike not found' });
    }

    res.json(bike);
  } catch (error) {
    console.error('Error fetching bike:', error);
    res.status(500).json({ error: 'Server error while fetching bike' });
  }
});

router.post('/', authenticateToken, [
  body('brand').trim().isLength({ min: 1 }),
  body('model').trim().isLength({ min: 1 }),
  body('year').isInt({ min: 1900, max: new Date().getFullYear() + 1 }),
  body('price').isFloat({ min: 0 }),
  body('kilometers_driven').isInt({ min: 0 }),
  body('location').trim().isLength({ min: 1 }),
  body('image_url').optional({ checkFalsy: true }).isURL()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { brand, model, year, price, kilometers_driven, location, image_url } = req.body;

    const newBike = await Bike.create({
      brand,
      model,
      year,
      price,
      kilometers_driven,
      location,
      image_url: image_url || null,
      seller_id: req.user.id
    });

    res.status(201).json(newBike);
  } catch (error) {
    console.error('Error creating bike:', error);
    res.status(500).json({ error: 'Server error while creating bike' });
  }
});

router.put('/:id', authenticateToken, [
  body('brand').trim().isLength({ min: 1 }),
  body('model').trim().isLength({ min: 1 }),
  body('year').isInt({ min: 1900, max: new Date().getFullYear() + 1 }),
  body('price').isFloat({ min: 0 }),
  body('kilometers_driven').isInt({ min: 0 }),
  body('location').trim().isLength({ min: 1 }),
  body('image_url').optional().isURL()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { brand, model, year, price, kilometers_driven, location, image_url } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid bike ID' });
    }

    const existingBike = await Bike.findById(parseInt(id));
    if (!existingBike) {
      return res.status(404).json({ error: 'Bike not found' });
    }

    if (existingBike.seller_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to edit this bike' });
    }

    const updatedBike = await Bike.update(parseInt(id), {
      brand,
      model,
      year,
      price,
      kilometers_driven,
      location,
      image_url: image_url || null
    });

    res.json(updatedBike);
  } catch (error) {
    console.error('Error updating bike:', error);
    res.status(500).json({ error: 'Server error while updating bike' });
  }
});

router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid bike ID' });
    }

    const existingBike = await Bike.findById(parseInt(id));
    if (!existingBike) {
      return res.status(404).json({ error: 'Bike not found' });
    }

    if (existingBike.seller_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this bike' });
    }

    await Bike.delete(parseInt(id));
    res.json({ message: 'Bike deleted successfully' });
  } catch (error) {
    console.error('Error deleting bike:', error);
    res.status(500).json({ error: 'Server error while deleting bike' });
  }
});

module.exports = router;
