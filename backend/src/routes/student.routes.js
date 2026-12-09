const router = require('express').Router();
const controller = require('../controllers/student.controller');
const validate = require('../middleware/validate');
const { studentFields, idParam } = require('../validators/student.validator');

router.route('/')
  .get(controller.getStudents)
  .post(studentFields, validate, controller.createStudent);
router.route('/:id')
  .get(idParam, validate, controller.getStudentById)
  .put(idParam, studentFields, validate, controller.updateStudent)
  .delete(idParam, validate, controller.deleteStudent);

module.exports = router;
