const appError = require('../utils/apperror');
const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body);
        if (error) {
            return next(appError(error.details[0].message, 400));
        }
        req.body = value;
        next();
    };
};
module.exports = validate;