const { readDB, writeDB } = require('../utils/datastore');

exports.listSubjects = (req, res) => {
    try {
        const db = readDB();
        res.json(db.subjects);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching subjects' });
    }
};

exports.getSubject = (req, res) => {
    try {
        const db = readDB();
        const subject = db.subjects.find(s => s.id == req.params.id);
        if (!subject) return res.status(404).json({ message: 'Subject not found' });
        res.json(subject);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching subject' });
    }
};

exports.createSubject = (req, res) => {
    try {
        const { schoolSubject, effectif } = req.body;
        if (!schoolSubject || !effectif) {
            return res.status(400).json({ message: 'Subject name and effectif are required' });
        }
        const db = readDB();
        const subject = { id: Date.now(), schoolSubject, effectif };
        db.subjects.push(subject);
        writeDB(db);
        res.status(201).json(subject);
    } catch (err) {
        res.status(500).json({ message: 'Error creating subject' });
    }
};

exports.updateSubject = (req, res) => {
    try {
        const { schoolSubject, effectif } = req.body;
        const db = readDB();
        const subject = db.subjects.find(s => s.id == req.params.id);
        if (!subject) return res.status(404).json({ message: 'Subject not found' });
        if (schoolSubject) subject.schoolSubject = schoolSubject;
        if (effectif) subject.effectif = effectif;
        writeDB(db);
        res.json(subject);
    } catch (err) {
        res.status(500).json({ message: 'Error updating subject' });
    }
};

exports.deleteSubject = (req, res) => {
    try {
        const db = readDB();
        const index = db.subjects.findIndex(s => s.id == req.params.id);
        if (index === -1) return res.status(404).json({ message: 'Subject not found' });
        db.subjects.splice(index, 1);
        writeDB(db);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: 'Error deleting subject' });
    }
};
