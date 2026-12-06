require('dotenv').config();
const express = require('express');
const path = require('path');
const { getServerIP } = require('./utils/network');
const { default: open } = require('open');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/dashboard', (req, res) => {
    res.render('pages/dashboard');
});

app.get('/login', (req, res) => {
    res.render('pages/login');
});

app.get('/profile', (req, res) => {
    res.render('pages/profile');
});

app.get('/project', (req, res) => {
    res.render('pages/project');
});

app.get('/resources', (req, res) => {
    res.render('pages/resume');
});

app.get('/progress', (req, res) => {
    res.render('pages/progress');
});

app.use((req, res) => {
    res.status(404).send('Page not found. <a href="/">Go back home</a>');
});

const PORT = process.env.PORT || 3000;
const IP = process.env.HOST || getServerIP();
const link = `http://${IP}:${PORT}`;

app.listen(PORT, IP, () => {
    console.log('Server is running on ' + link);
    if (process.env.OPEN_BROWSER !== 'false') {
        open(link).catch(() => {});
    }
});
