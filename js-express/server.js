require('dotenv').config();

const express = require('express');
const session = require('express-session');
const path = require('path');
const authRoutes = require('./src/routes/auth');
const { requireAuth } = require('./src/middleware/requireAuth');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || 'local-dev-only-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: false // Set true behind HTTPS in production
  }
}));

app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/profile', requireAuth, (req, res) => {
  res.render('profile', { user: req.session.user, account: req.session.account });
});

app.get('/api/me', requireAuth, (req, res) => {
  res.json({ user: req.session.user, account: req.session.account });
});

app.use('/auth', authRoutes);

app.listen(port, () => {
  console.log(`Node Express Entra ID example running at http://localhost:${port}`);
});
