const userREpo = require('../repositories/user.repo');
const appError = require('../utils/apperror');

async function getAllUser() {
    try {
        return await userREpo.findAll();
    } catch {
        throw appError('Failed to fetch users', 500);
    }
    // logic
};
async function getUserById(id) {
    try {
        return await userREpo.findbyId(id);
    } catch {
        throw appError('Failed to fetch user', 500);
    }
    // logic
};
async function getUserByEmail(email) {
    try {
        return await userREpo.findByEmail(email);
    } catch {
        throw appError('Failed to fetch user', 500);
    }
    // logic
};


module.exports = {
    getAllUser,
    getUserById,
    getUserByEmail
};

