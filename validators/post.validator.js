const joi = require('joi');

const postValid = {
    createPost: joi.object({
        title: joi.string().min(3).required().messages({
            'string.min': 'title must be at least 3 characters',
            'any.required': 'title is required'
        }),
        content: joi.string().min(10).required().messages({
            'string.min': 'content must be at least 10 characters',
            'any.required': 'content is required'
        }),
    })
};

module.exports = postValid;