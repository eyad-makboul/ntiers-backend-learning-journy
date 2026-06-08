const jwt = require('jsonwebtoken');
const appError = require('../utils/apperror');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(appError('Unauthorized', 401));
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.SECRET_KEY);
        req.user = decoded; // Attach user info to request object
        next();
    } catch (err) {
        return next(appError('Invalid token', 401));
    }
};

module.exports = authMiddleware;