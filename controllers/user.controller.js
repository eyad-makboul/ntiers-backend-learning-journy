const userService = require('../services/user.service');
const appError = require('../utils/apperror');


async function getAllUser(req,res,next) {
    try {
        const users = await userService.getAllUser();
        res.status(200).json(users);
    } catch (err) {
        next(err);
    }
};

async function getUserById(req,res,next) {
    try {
        const {id} = req.params;
        const user = await userService.getUserById(id);
        if(!user){
            return next(appError('user not found', 404));
        }
        res.status(200).json(user);
    } catch (err) {
        next(err);
    }
};

async function getUserByEmail(req,res,next) {
    try {
        const {email} = req.query;
        const user = await userService.getUserByEmail(email);
        if(!user){
            return next(appError('user not found', 404));
        }
        res.status(200).json(user);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllUser,
    getUserById,
    getUserByEmail,
};  