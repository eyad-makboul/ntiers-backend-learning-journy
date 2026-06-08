const joi = require('joi');

const commentValid = {
    createComment: joi.object({
        content: joi.string().min(3).required().messages({
            'string.min': 'content must be at least 3 characters',
            'any.required': 'content is required'
        }),
    })
};

module.exports = commentValid;