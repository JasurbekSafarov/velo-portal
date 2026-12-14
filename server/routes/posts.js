module.exports = require('./crud')(require('../models/Post'), { sort: { createdAt: -1 }, filters: ['section'] });
