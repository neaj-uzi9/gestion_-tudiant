require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const studentsRoutes = require('./routes/students');
const dashboardRoutes = require('./routes/dashboard');
const teachersRoutes = require('./routes/teachers');
const subjectsRoutes = require('./routes/subjects');
const classesRoutes = require('./routes/classes');
const absencesRoutes = require('./routes/absences');
const notesRoutes = require('./routes/notes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Seed admin user from environment variables (safe for initial setup only)
const { readDB, writeDB } = require('./utils/datastore');
const bcrypt = require('bcryptjs');

function seedAdminFromEnv() {
	const adminEmail = process.env.ADMIN_EMAIL;
	const adminPassword = process.env.ADMIN_PASSWORD;
	if (!adminEmail || !adminPassword) return;

	try {
		const db = readDB();
		const exists = db.users.find(u => u.email === adminEmail);
		if (exists) return;
		const hashed = bcrypt.hashSync(adminPassword, 8);
		const user = { id: Date.now(), name: 'Admin', email: adminEmail, password: hashed };
		db.users.push(user);
		writeDB(db);
		console.log('Admin user seeded from .env');
	} catch (err) {
		console.error('Failed to seed admin user:', err.message || err);
	}
}

function seedPredefinedClasses() {
	try {
		const db = readDB();
		const predefinedClasses = [
			{ id: 1, name: '6th Grade', level: '6' },
			{ id: 2, name: '7th Grade', level: '7' },
			{ id: 3, name: '8th Grade', level: '8' },
			{ id: 4, name: '9th Grade', level: '9' }
		];
		
		// Only seed if classes array is empty
		if (!db.classes || db.classes.length === 0) {
			db.classes = predefinedClasses;
			writeDB(db);
			console.log('Predefined classes (6-9) seeded');
		}
	} catch (err) {
		console.error('Failed to seed classes:', err.message || err);
	}
}

seedAdminFromEnv();
seedPredefinedClasses();

app.get('/', (req, res) => res.json({ message: 'Backend running' }));

app.use('/api/auth', authRoutes);
app.use('/api/students', studentsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/teachers', teachersRoutes);
app.use('/api/subjects', subjectsRoutes);
app.use('/api/classes', classesRoutes);
app.use('/api/absences', absencesRoutes);
app.use('/api/notes', notesRoutes);

// 404
app.use((req, res) => res.status(404).json({ message: 'Not found' }));

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));

