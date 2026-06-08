const postService = require('../services/post.service');
const appError = require('../utils/apperror');

async function getAllPosts(req,res,next) {
    try {
        const posts = await postService.getAllPosts();
        res.status(200).json(posts);
        if(!posts){
            return next(appError('posts not found', 404));
        }
    } catch (err) {
        next(err);
    };
};

async function getPostById(req,res,next) {
    try {
        const {id} = req.params;
        const post = await postService.getPostById(id);
        if(!post){
            return next(appError('post not found', 404));
        }
        res.status(200).json(post);
    } catch (err) {
        next(err);
    }
};  

async function getPostByTitle(req,res,next) {
    try {
        const {title} = req.query;
        const post = await postService.getPostByTitle(title);
        if(!post){
            return next(appError('post not found', 404));
        }
        res.status(200).json(post);
    } catch (err) {
        next(err);
    }
};      

async function createPost(req,res,next) {
    try {
        const {title, content} = req.body;
        const userId = req.user._id;
        const postData = {title, content, userId};
        const post = await postService.createPost(postData);
        res.status(201).json(post);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllPosts,
    getPostById,
    getPostByTitle,
    createPost,
};