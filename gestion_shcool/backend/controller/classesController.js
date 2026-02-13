const { readDB, writeDB } = require('../utils/datastore');

exports.listClasses = (req, res) => {
    try {
        const db = readDB();
        // Enrich classes with student counts
        const classesWithCounts = db.classes.map(c => ({
            ...c,
            studentCount: db.students.filter(s => s.class === c.name).length
        }));
        res.json(classesWithCounts);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching classes' });
    }
};

exports.getClass = (req, res) => {
    try {
        const db = readDB();
        const classItem = db.classes.find(c => c.id == req.params.id);
        if (!classItem) return res.status(404).json({ message: 'Class not found' });
        res.json(classItem);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching class' });
    }
};

exports.createClass = (req, res) => {
    try {
        const { name, level } = req.body;
        if (!name) {
            return res.status(400).json({ message: 'Class name is required' });
        }
        const db = readDB();
        const classItem = { id: Date.now(), name, level: level || '' };
        db.classes.push(classItem);
        writeDB(db);
        res.status(201).json(classItem);
    } catch (err) {
        res.status(500).json({ message: 'Error creating class' });
    }
};

exports.updateClass = (req, res) => {
    try {
        const { name, level } = req.body;
        const db = readDB();
        const classItem = db.classes.find(c => c.id == req.params.id);
        if (!classItem) return res.status(404).json({ message: 'Class not found' });
        if (name) classItem.name = name;
        if (level !== undefined) classItem.level = level;
        writeDB(db);
        res.json(classItem);
    } catch (err) {
        res.status(500).json({ message: 'Error updating class' });
    }
};

exports.deleteClass = (req, res) => {
    try {
        const db = readDB();
        const index = db.classes.findIndex(c => c.id == req.params.id);
        if (index === -1) return res.status(404).json({ message: 'Class not found' });
        db.classes.splice(index, 1);
        writeDB(db);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: 'Error deleting class' });
    }
};
