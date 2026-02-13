const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { readDB, writeDB } = require('../utils/datastore');

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

function register(req, res) {
    const { name, email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    const db = readDB();
    const exists = db.users.find(u => u.email === email);
    if (exists) return res.status(409).json({ message: 'User already exists' });

    const hashed = bcrypt.hashSync(password, 8);
    const user = { id: Date.now(), name: name || '', email, password: hashed };
    db.users.push(user);
    writeDB(db);
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
    }

    function login(req, res) {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    const db = readDB();
    const user = db.users.find(u => u.email === email);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = bcrypt.compareSync(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
}

module.exports = { register, login };
