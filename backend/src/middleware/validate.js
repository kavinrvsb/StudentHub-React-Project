const { validationResult } = require('express-validator');

module.exports = function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Please check the submitted details.',
      errors: result.array().map(error => ({ field: error.path, message: error.msg }))
    });
  }
  next();
};
