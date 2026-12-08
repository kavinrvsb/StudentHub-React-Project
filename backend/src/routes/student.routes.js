const express = require('express');
const {
  createStudent, getStudents, getStudentById, updateStudent, deleteStudent
} = require('../controllers/student.controller');
const validateRequest = require('../middleware/validate');
const { studentFields, idParam } = require('../validators/student.validator');

const router = express.Router();

router.route('/')
  .post(studentFields, validateRequest, createStudent)
  .get(getStudents);

router.route('/:id')
  .get(idParam, validateRequest, getStudentById)
  .put(idParam, studentFields, validateRequest, updateStudent)
  .delete(idParam, validateRequest, deleteStudent);

module.exports = router;
