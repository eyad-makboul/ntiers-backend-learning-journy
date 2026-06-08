const Post = require('../models/post.model');
const appError = require('../utils/apperror');

async function findAll() {
    try {
        return await Post.find(),
        res.status(200).json(users);
    } catch {
        throw appError('Failed to fetch posts', 500);
    }
}; 
async function findbyId(id) {
    try {
        return await Post.findById(id);
    } catch {
        throw appError('Failed to fetch post', 500);
    }
};

async function findByTitle(title) {
    try {
        return await Post.findOne({title});
    } catch {
        throw appError('Failed to fetch post', 500);
    }
};  
async function createPost(postData) {
    try {
        const post = new Post(postData);
        return await post.save();
    } catch {
        throw appError('Failed to create post', 500);
    }
};

module.exports = {
    findAll,
    findbyId,
    findByTitle,
    createPost
};