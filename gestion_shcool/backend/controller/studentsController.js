const { readDB, writeDB } = require('../utils/datastore');

function normalizeStudentIds(db) {
    if (!db.students) db.students = [];
    let changed = false;
    db.students.forEach((s, i) => {
        const expected = i + 1;
        if (s.id !== expected) {
            s.id = expected;
            changed = true;
        }
    });
    if (changed) writeDB(db);
    return changed;
}

function listStudents(req, res) {
  const db = readDB();
  normalizeStudentIds(db);
  res.json(db.students);
}

function getStudent(req, res) {
  const db = readDB();
  normalizeStudentIds(db);
  const id = Number(req.params.id);
  const student = db.students.find(s => s.id === id);
  if (!student) return res.status(404).json({ message: 'Not found' });
  res.json(student);
}

function createStudent(req, res) {
  const { name, class: className } = req.body;
  if (!name) return res.status(400).json({ message: 'Name required' });
  const db = readDB();
  normalizeStudentIds(db);
  const nextId = db.students.length + 1;
  const student = { id: nextId, name, class: className || null };
  db.students.push(student);
  writeDB(db);
  res.status(201).json(student);
}

function updateStudent(req, res) {
  const db = readDB();
  normalizeStudentIds(db);
  const id = Number(req.params.id);
  const idx = db.students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  const updated = Object.assign(db.students[idx], req.body);
  db.students[idx] = updated;
  writeDB(db);
  res.json(updated);
}

function deleteStudent(req, res) {
  const db = readDB();
  normalizeStudentIds(db);
  const id = Number(req.params.id);
  const idx = db.students.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Not found' });
  db.students.splice(idx, 1);
  db.students.forEach((s, i) => { s.id = i + 1; });
  writeDB(db);
  res.status(204).end();
}

module.exports = { listStudents, getStudent, createStudent, updateStudent, deleteStudent };
