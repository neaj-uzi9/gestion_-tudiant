const { readDB, writeDB } = require('../utils/datastore');

function normalizeTeacherIds(db) {
    if (!db.teachers) db.teachers = [];
    let changed = false;
    db.teachers.forEach((t, i) => {
        const expected = i + 1;
        if (t.id !== expected) {
            t.id = expected;
            changed = true;
        }
    });
    if (changed) writeDB(db);
    return changed;
}

exports.listTeachers = (req, res) => {
    try {
        const db = readDB();
        normalizeTeacherIds(db);
        res.json(db.teachers);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching teachers' });
    }
};

exports.getTeacher = (req, res) => {
    try {
        const db = readDB();
        normalizeTeacherIds(db);
        const id = Number(req.params.id);
        const teacher = db.teachers.find(t => t.id === id);
        if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
        res.json(teacher);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching teacher' });
    }
};

exports.createTeacher = (req, res) => {
    try {
        const { name, email, matiere } = req.body;
        if (!name || !email) {
            return res.status(400).json({ message: 'Name and email are required' });
        }
        const db = readDB();
        normalizeTeacherIds(db);
        // Assign sequential ID: next index + 1
        const nextId = db.teachers.length + 1;
        const teacher = { id: nextId, name, email, matiere: matiere || '' };
        db.teachers.push(teacher);
        writeDB(db);
        res.status(201).json(teacher);
    } catch (err) {
        res.status(500).json({ message: 'Error creating teacher' });
    }
};

exports.updateTeacher = (req, res) => {
    try {
        const { name, email, matiere } = req.body;
        const db = readDB();
        normalizeTeacherIds(db);
        const id = Number(req.params.id);
        const teacher = db.teachers.find(t => t.id === id);
        if (!teacher) return res.status(404).json({ message: 'Teacher not found' });
        if (name) teacher.name = name;
        if (email) teacher.email = email;
        if (matiere !== undefined) teacher.matiere = matiere;
        writeDB(db);
        res.json(teacher);
    } catch (err) {
        res.status(500).json({ message: 'Error updating teacher' });
    }
};

exports.deleteTeacher = (req, res) => {
    try {
        const db = readDB();
        normalizeTeacherIds(db);
        const id = Number(req.params.id);
        const index = db.teachers.findIndex(t => t.id === id);
        if (index === -1) return res.status(404).json({ message: 'Teacher not found' });
        db.teachers.splice(index, 1);
        // Reassign sequential IDs starting at 1
        db.teachers.forEach((t, i) => { t.id = i + 1; });
        writeDB(db);
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: 'Error deleting teacher' });
    }
};
