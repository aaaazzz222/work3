const Recipe = require('../models/Recipe');

// @desc    Create a new recipe
// @route   POST /api/recipes
// @access  Private
exports.createRecipe = async (req, res, next) => {
  try {
    const { title, ingredients, instructions, prepTime } = req.body;

    // Validate request body
    if (!title || !ingredients || !instructions) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, ingredients, and instructions'
      });
    }

    // Validate ingredients is an array
    if (!Array.isArray(ingredients)) {
      return res.status(400).json({
        success: false,
        message: 'Ingredients must be an array'
      });
    }

    // Create recipe with authenticated user as author
    const recipe = await Recipe.create({
      title,
      ingredients,
      instructions,
      prepTime,
      author: req.user.id
    });

    // Populate author information
    await recipe.populate('author', 'username email');

    res.status(201).json({
      success: true,
      message: 'Recipe created successfully',
      data: { recipe }
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    next(error);
  }
};

// @desc    Get all recipes for current user
// @route   GET /api/recipes
// @access  Private
exports.getRecipes = async (req, res, next) => {
  try {
    // Find all recipes where author matches current user
    const recipes = await Recipe.find({ author: req.user.id })
      .populate('author', 'username email')
      .sort('-createdAt'); // Sort by newest first

    res.status(200).json({
      success: true,
      count: recipes.length,
      data: { recipes }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single recipe by ID
// @route   GET /api/recipes/:id
// @access  Private
exports.getRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate('author', 'username email');

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }

    // Check if the recipe belongs to the current user
    if (recipe.author._id.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this recipe'
      });
    }

    res.status(200).json({
      success: true,
      data: { recipe }
    });
  } catch (error) {
    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }

    next(error);
  }
};

// @desc    Update recipe
// @route   PUT /api/recipes/:id
// @access  Private
exports.updateRecipe = async (req, res, next) => {
  try {
    let recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }

    // Check if the recipe belongs to the current user
    if (recipe.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this recipe'
      });
    }

    // Validate ingredients if provided
    if (req.body.ingredients && !Array.isArray(req.body.ingredients)) {
      return res.status(400).json({
        success: false,
        message: 'Ingredients must be an array'
      });
    }

    // Update recipe
    recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true, // Return updated document
        runValidators: true // Run schema validators
      }
    ).populate('author', 'username email');

    res.status(200).json({
      success: true,
      message: 'Recipe updated successfully',
      data: { recipe }
    });
  } catch (error) {
    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    next(error);
  }
};

// @desc    Delete recipe
// @route   DELETE /api/recipes/:id
// @access  Private
exports.deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }

    // Check if the recipe belongs to the current user
    if (recipe.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this recipe'
      });
    }

    await recipe.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully',
      data: {}
    });
  } catch (error) {
    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }

    next(error);
  }
};
