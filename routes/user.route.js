const userController = require('../controllers/user.controller');
const express = require('express');
const router = express.Router();
const userValid = require('../validators/user.validator');
const joiMiddleware = require('../middlewares/joi.middleware');


router.get('/getAllUser', userController.getAllUser);
router.get('/getById/:id', userController.getUserById);
router.get('/email', userController.getUserByEmail);


module.exports = router;