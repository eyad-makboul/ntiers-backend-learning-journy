const postController = require('../controllers/post.controller');
const express = require('express');
const router = express.Router();
const postValid = require('../validators/post.validator');
const joiMiddleware = require('../middlewares/joi.middleware');

router.get('/getAllPosts', postController.getAllPosts);
router.get('/getById/:id', postController.getPostById);
router.get('/getByTitle', postController.getPostByTitle);
router.post('/createPost', joiMiddleware(postValid.createPost), postController.createPost);

module.exports = router;