const express = require('express');
const router = express.Router();
const subjects = require('../controller/subjectsController');
const { authenticate } = require('../middlewares/auth');

router.get('/', subjects.listSubjects);
router.get('/:id', subjects.getSubject);
router.post('/', authenticate, subjects.createSubject);
router.put('/:id', authenticate, subjects.updateSubject);
router.delete('/:id', authenticate, subjects.deleteSubject);

module.exports = router;
