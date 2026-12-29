const router = require('express').Router();
const verifyToken = require('../middlewares/verifyToken');
const authorizeRoles = require('../middlewares/roleAuth');
const { addCategory, getAllCategories, getCategoryById } = require('../controllers/category.controller');

// Only authenticated admins can add new categories
router.post('/categories', verifyToken, authorizeRoles('admin'), addCategory);
router.get('/categories', getAllCategories);
router.get('/categories/:id', getCategoryById);

module.exports = router;
