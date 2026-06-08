const joi = require('joi');

const loginValid = {
    login: joi.object({
        email: joi.string().email().required().messages({
            'string.email': 'email must be a valid email',
            'any.required': 'email is required'
        }),
        password: joi.string().min(6).required().messages({
            'string.min': 'password must be at least 6 characters',
            'any.required': 'password is required'
        }),
    })
};

module.exports = loginValid;