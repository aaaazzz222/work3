const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a recipe title'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  ingredients: {
    type: [String],
    required: [true, 'Please provide at least one ingredient'],
    validate: {
      validator: function(arr) {
        return arr && arr.length > 0;
      },
      message: 'Recipe must have at least one ingredient'
    }
  },
  instructions: {
    type: String,
    required: [true, 'Please provide cooking instructions'],
    minlength: [10, 'Instructions must be at least 10 characters long']
  },
  prepTime: {
    type: Number,
    required: false,
    min: [1, 'Preparation time must be at least 1 minute'],
    max: [1440, 'Preparation time cannot exceed 24 hours (1440 minutes)']
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Recipe must have an author']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
recipeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Update the updatedAt field before updating
recipeSchema.pre('findOneAndUpdate', function(next) {
  this.set({ updatedAt: Date.now() });
  next();
});

module.exports = mongoose.model('Recipe', recipeSchema);
