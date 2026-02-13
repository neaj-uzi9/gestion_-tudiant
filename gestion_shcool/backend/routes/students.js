const express = require('express');
const router = express.Router();
const students = require('../controller/studentsController');
const { authenticate } = require('../middlewares/auth');

router.get('/', students.listStudents);
router.get('/:id', students.getStudent);
router.post('/', authenticate, students.createStudent);
router.put('/:id', authenticate, students.updateStudent);
router.delete('/:id', authenticate, students.deleteStudent);

module.exports = router;
