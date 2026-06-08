const joi= require('joi');

const userValid = joi.object({
    name : joi.string().min(3).required().messages({
        'string.min':'name must be 3 charc at least ya qlpy',
        'any.required':'name is require'
    }),
    email : joi.string().required().email().messages({
        'string.email':'invalid email',
        'any.required':'email requierd'
    }),
    role: joi.string().valid('dev','user','admin').required().default('user'),
    password: joi.string().required().min(6).max(14),

    confirmpassword: joi.string().required().valid(joi.ref('password')),
    age: joi.number().integer().min(18).max(95),
});

module.exports = userValid;