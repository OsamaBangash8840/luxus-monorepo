const verifyToken = require('./verifyToken');
const authorizeRoles = require('./roleAuth');

// Composed standard admin authentication middleware (401 Unauthorized / 403 Forbidden)
const adminAuth = (req, res, next) => {
    verifyToken(req, res, (err) => {
        if (err) return next(err);
        authorizeRoles('admin')(req, res, next);
    });
};

module.exports = { adminAuth };
