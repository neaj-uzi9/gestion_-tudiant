const { readDB } = require('../utils/datastore');

function getDashboard(req, res) {
  const db = readDB();
  const stats = {
    students: db.students.length,
    teachers: db.teachers ? db.teachers.length : 0,
    subjects: db.subjects ? db.subjects.length : 0,
    classes: db.classes ? db.classes.length : 0,
  };
  res.json({ stats, user: req.user });
}

module.exports = { getDashboard };
