const { readDB, writeDB } = require('../utils/datastore');

exports.listAbsences = (req, res) => {
    try {
        const db = readDB();
        res.json(db.absences);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching absences' });
    }
};

exports.getAbsence = (req, res) => {
    try {
        const db = readDB();
        const absence = db.absences.find(a => a.id == req.params.id);
        if (!absence) return res.status(404).json({ message: 'Absence not found' });
        res.json(absence);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching absence' });
    }
};

exports.createAbsence = (req, res) => {
    try {
        const { studentId, date, reason } = req.body;
        if (!studentId || !date) {
            return res.status(400).json({ message: 'Student ID and date are required' });
        }
        const db = readDB();
        const absence = { id: Date.now(), studentId, date, reason: reason || '' };
        db.absences.push(absence);
        writeDB(db);
        res.status(201).json(absence);
    } catch (err) {
        res.status(500).json({ message: 'Error creating absence' });
    }
};

exports.updateAbsence = (req, res) => {
    try {
        const { date, reason } = req.body;
        const db = readDB();
        const absence = db.absences.find(a => a.id == req.params.id);
        if (!absence) return res.status(404).json({ message: 'Absence not found' });
        if (date) absence.date = date;
        if (reason !== undefined) absence.reason = reason;
        writeDB(db);
        res.json(absence);
    } catch (err) {
        res.status(500).json({ message: 'Error updating absence' });
    }
};

exports.deleteAbsence = (req, res) => {
    try {
        const db = readDB();
        const index = db.absences.findIndex(a => a.id == req.params.id);
        if (index === -1) return res.status(404).json({ message: 'Absence not found' });
        db.absences.splice(index, 1);
        writeDB(db);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: 'Error deleting absence' });
    }
};
