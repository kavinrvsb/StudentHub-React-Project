const { body, param } = require('express-validator');

const studentFields = [
  body('full_name').trim().notEmpty().withMessage('Full name is required').isLength({ max: 100 }).withMessage('Name must be 100 characters or fewer'),
  body('email').trim().isEmail().withMessage('Enter a valid email').isLength({ max: 150 }).withMessage('Email must be 150 characters or fewer'),
  body('phone').trim().matches(/^[0-9+\-\s()]{7,20}$/).withMessage('Enter a valid phone number'),
  body('course').trim().notEmpty().withMessage('Course is required').isLength({ max: 100 }),
  body('year_of_study').isInt({ min: 1, max: 6 }).withMessage('Year of study must be between 1 and 6'),
  body('department').trim().notEmpty().withMessage('Department is required').isLength({ max: 100 }),
  body('address').optional({ nullable: true }).trim().isLength({ max: 255 }).withMessage('Address must be 255 characters or fewer')
];
const idParam = [param('id').isInt({ min: 1 }).withMessage('Student ID must be a positive integer')];
module.exports = { studentFields, idParam };
