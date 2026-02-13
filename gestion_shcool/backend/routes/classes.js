const express = require('express');
const router = express.Router();
const classes = require('../controller/classesController');
const { authenticate } = require('../middlewares/auth');

router.get('/', classes.listClasses);
router.get('/:id', classes.getClass);
router.post('/', authenticate, classes.createClass);
router.put('/:id', authenticate, classes.updateClass);
router.delete('/:id', authenticate, classes.deleteClass);

module.exports = router;
