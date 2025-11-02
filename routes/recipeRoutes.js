const express = require('express');
const router = express.Router();
const {
  createRecipe,
  getRecipes,
  getRecipe,
  updateRecipe,
  deleteRecipe
} = require('../controllers/recipeController');
const { protect } = require('../middleware/authMiddleware');

// All recipe routes require authentication
router.use(protect);

// Routes
router.route('/')
  .post(createRecipe)    // POST /api/recipes - Create new recipe
  .get(getRecipes);      // GET /api/recipes - Get all user's recipes

router.route('/:id')
  .get(getRecipe)        // GET /api/recipes/:id - Get single recipe
  .put(updateRecipe)     // PUT /api/recipes/:id - Update recipe
  .delete(deleteRecipe); // DELETE /api/recipes/:id - Delete recipe

module.exports = router;
