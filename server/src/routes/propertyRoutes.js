const express = require('express');
const router = express.Router();
const {
  getProperties,
  getPropertyById,
  getMyListings,
  createProperty,
  updateProperty,
  deleteProperty,
} = require('../controllers/propertyController');
const { protect } = require('../middleware/auth');

// Public routes (no login needed)
router.get('/', getProperties);

// Protected routes (must be logged in) - placed BEFORE '/:id' so 'my-listings' isn't treated as an ID
router.get('/my-listings', protect, getMyListings);
router.post('/', protect, createProperty);
router.put('/:id', protect, updateProperty);
router.delete('/:id', protect, deleteProperty);

// Public route for single property - placed after 'my-listings' to avoid route conflicts
router.get('/:id', getPropertyById);

module.exports = router;