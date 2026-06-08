const User = require('../models/user.model');
const appError = require('../utils/apperror');

async function findAll (){
   try {
    return await User.find();
   } catch {
    throw appError('Failed to fetch users', 500);
   }
};

async function findbyId(id) {
    try {
        return await User.findById(id);
    } catch {
        throw appError('Failed to fetch user', 500);
    }
};

async function findByEmail(email) {
    try {
        return await User.findOne({email});
    } catch {
        throw appError('Failed to fetch user', 500);
    }
};


module.exports = {
    findAll,
    findbyId,
    findByEmail
};

    
