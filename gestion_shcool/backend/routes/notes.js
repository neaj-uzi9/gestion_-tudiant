const express = require('express');
const router = express.Router();
const notes = require('../controller/notesController');
const { authenticate } = require('../middlewares/auth');

router.get('/', notes.listNotes);
router.get('/:id', notes.getNote);
router.post('/', authenticate, notes.createNote);
router.put('/:id', authenticate, notes.updateNote);
router.delete('/:id', authenticate, notes.deleteNote);

module.exports = router;
