const joi = require('joi');

const registerValid = {
    register: joi.object({
        name: joi.string().min(3).required().messages({
            'string.min': 'name must be at least 3 characters',
            'any.required': 'name is required'
        }),
        email: joi.string().email().required().messages({
            'string.email': 'email must be a valid email',
            'any.required': 'email is required'
        }),
        role: joi.string().valid('dev', 'user', 'admin').required().messages({
            'any.required': 'role is required'
        }),
        password: joi.string().min(6).required().messages({
            'string.min': 'password must be at least 6 characters',
            'any.required': 'password is required'
        }),
        confirmpassword: joi.string().valid(joi.ref('password')).required().messages({
            'any.only': 'confirm password must match password',
            'any.required': 'confirm password is required'
        }),
    })
};

module.exports = registerValid;