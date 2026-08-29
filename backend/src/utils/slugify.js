const slugify = require('slugify');

/**
 * Generates a clean, URL-safe slug from restaurant name.
 */
const generateSlug = (text) => {
  return slugify(text, {
    lower: true,
    strict: true,
    trim: true,
  });
};

module.exports = {
  generateSlug,
};
