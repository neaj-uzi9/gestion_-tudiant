const express = require('express');
const router = express.Router();
const absences = require('../controller/absencesController');
const { authenticate } = require('../middlewares/auth');

router.get('/', absences.listAbsences);
router.get('/:id', absences.getAbsence);
router.post('/', authenticate, absences.createAbsence);
router.put('/:id', authenticate, absences.updateAbsence);
router.delete('/:id', authenticate, absences.deleteAbsence);

module.exports = router;
