const express = require('express');
const mongoose = require('mongoose');
const Section = require('../models/Section');
const Post = require('../models/Post');
const { auth, staff } = require('../middleware/auth');

const router = express.Router();

// Deleting a section also deletes its posts (declared before the generic CRUD router).
router.delete('/:id', auth, staff, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Not found' });
    const item = await Section.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    await Post.deleteMany({ section: item._id });
    res.json({ message: 'Deleted' });
  } catch (e) {
    next(e);
  }
});

router.use(require('./crud')(Section, { sort: { createdAt: 1 } }));

module.exports = router;
