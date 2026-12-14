const { Schema, model } = require('mongoose');
const text = require('./i18n');

// An entry inside a custom section (same shape as a news item).
module.exports = model(
  'Post',
  new Schema(
    {
      section: { type: Schema.Types.ObjectId, ref: 'Section', required: true, index: true },
      title: text(true),
      body: text(),
      imageUrl: String,
    },
    { timestamps: true }
  )
);
