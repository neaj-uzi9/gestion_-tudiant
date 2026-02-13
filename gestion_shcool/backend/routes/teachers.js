const express = require('express');
const router = express.Router();
const teachers = require('../controller/teachersController');
const { authenticate } = require('../middlewares/auth');

router.get('/', teachers.listTeachers);
router.get('/:id', teachers.getTeacher);
router.post('/', authenticate, teachers.createTeacher);
router.put('/:id', authenticate, teachers.updateTeacher);
router.delete('/:id', authenticate, teachers.deleteTeacher);

module.exports = router;
