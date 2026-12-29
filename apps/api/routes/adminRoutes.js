const router = require('express').Router();
const verifyToken = require('../middlewares/verifyToken');
const authorizeRoles = require('../middlewares/roleAuth');
const {
    getDashboardStats,
    updatePropertyStatus,
    getPendingStatus,
    getApprovedStatus,
    getRejectedStatus,
    getUsers,
    banUser
} = require('../controllers/admin.controller');

// Protect all admin endpoints with standard token verification and admin role check
router.use(verifyToken, authorizeRoles('admin'));

router.get('/stats', getDashboardStats);
router.put('/properties/:id/status', updatePropertyStatus);
router.get('/pending', getPendingStatus);
router.get('/approved', getApprovedStatus);
router.get('/rejected', getRejectedStatus);
router.get('/users', getUsers);
router.patch('/users/:id/ban', banUser);

module.exports = router;
