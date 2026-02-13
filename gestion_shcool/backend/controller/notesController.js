const { readDB, writeDB } = require('../utils/datastore');

exports.listNotes = (req, res) => {
    try {
        const db = readDB();
        res.json(db.notes);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching notes' });
    }
};

exports.getNote = (req, res) => {
    try {
        const db = readDB();
        const note = db.notes.find(n => n.id == req.params.id);
        if (!note) return res.status(404).json({ message: 'Note not found' });
        res.json(note);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching note' });
    }
};

exports.createNote = (req, res) => {
    try {
        const { studentId, subject, grade } = req.body;
        if (!studentId || !subject || grade === undefined) {
            return res.status(400).json({ message: 'Student ID, subject and grade are required' });
        }
        const db = readDB();
        const note = { id: Date.now(), studentId, subject, grade };
        db.notes.push(note);
        writeDB(db);
        res.status(201).json(note);
    } catch (err) {
        res.status(500).json({ message: 'Error creating note' });
    }
};

exports.updateNote = (req, res) => {
    try {
        const { subject, grade } = req.body;
        const db = readDB();
        const note = db.notes.find(n => n.id == req.params.id);
        if (!note) return res.status(404).json({ message: 'Note not found' });
        if (subject) note.subject = subject;
        if (grade !== undefined) note.grade = grade;
        writeDB(db);
        res.json(note);
    } catch (err) {
        res.status(500).json({ message: 'Error updating note' });
    }
};

exports.deleteNote = (req, res) => {
    try {
        const db = readDB();
        const index = db.notes.findIndex(n => n.id == req.params.id);
        if (index === -1) return res.status(404).json({ message: 'Note not found' });
        db.notes.splice(index, 1);
        writeDB(db);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: 'Error deleting note' });
    }
};
