const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const db = require('./database.js');

const app = express();
const PORT = 3000;
const saltRounds = 10; // For password hashing

// --- Middleware ---
app.use(express.json()); // To parse JSON bodies
app.use(express.static('public')); // To serve static files like HTML, CSS

// Session configuration
app.use(session({
    secret: 'a-very-strong-secret-key-that-is-hard-to-guess', // CHANGE THIS in production
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true if you're using HTTPS
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // Cookie expires in 24 hours
    }
}));

// --- API Endpoints ---

// 1. User Signup
app.post('/api/signup', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
    }

    bcrypt.hash(password, saltRounds, (err, hash) => {
        if (err) {
            return res.status(500).json({ error: 'Error hashing password.' });
        }

        db.run('INSERT INTO users (email, password_hash) VALUES (?, ?)', [email, hash], function(err) {
            if (err) {
                if (err.code === 'SQLITE_CONSTRAINT') {
                    return res.status(409).json({ error: 'Email already exists.' });
                }
                return res.status(500).json({ error: 'Error creating user.' });
            }
            res.status(201).json({ message: 'User created successfully!', userId: this.lastID });
        });
    });
});

// 2. User Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
    }

    db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
        if (err || !user) {
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        bcrypt.compare(password, user.password_hash, (err, result) => {
            if (result) {
                req.session.userId = user.id;
                req.session.userEmail = user.email;
                res.json({ message: 'Login successful!' });
            } else {
                res.status(401).json({ error: 'Invalid credentials.' });
            }
        });
    });
});

// 3. Check Session Status
app.get('/api/session', (req, res) => {
    if (req.session.userId) {
        res.json({ loggedIn: true, email: req.session.userEmail });
    } else {
        res.json({ loggedIn: false });
    }
});

// 4. Logout
app.post('/api/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ error: 'Could not log out.' });
        }
        res.clearCookie('connect.sid');
        res.json({ message: 'Logout successful!' });
    });
});

// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
});