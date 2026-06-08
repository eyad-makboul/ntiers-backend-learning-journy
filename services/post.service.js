const postRepo = require('../repositories/post.repo');
const appError = require('../utils/apperror');

async function getAllPosts() {
    try {
        return await postRepo.findAll();
    } catch {
        throw appError('Failed to fetch posts', 500);
    }
};
async function getPostById(id) {
    try {
        return await postRepo.findbyId(id);
    } catch {
        throw appError('Failed to fetch post', 500);
    }
};
async function getPostByTitle(title) {
    try {
        return await postRepo.findByTitle(title);
    } catch {
        throw appError('Failed to fetch post', 500);
    }
};
async function createPost(postData) {
    try {
        return await postRepo.createPost(postData);
    } catch {
        throw appError('Failed to create post', 500);
    }
};              

module.exports = {
    getAllPosts,
    getPostById,
    getPostByTitle,
    createPost
};