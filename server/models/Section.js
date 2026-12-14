const { Schema, model } = require('mongoose');
const text = require('./i18n');

// A custom section created from the admin panel with the "+" button.
module.exports = model('Section', new Schema({ name: text(true) }, { timestamps: true }));
