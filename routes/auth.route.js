const authController = require('../controllers/auth.controller');
const express = require('express');
const router = express.Router();
const userValid = require('../validators/user.validator');
const joiMiddleware = require('../middlewares/joi.middleware');

router.post('/register', joiMiddleware(userValid), authController.register);
router.post('/login', authController.login);

module.exports = router;