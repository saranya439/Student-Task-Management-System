const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve all static files from the current directory (CSS, images, etc.)
app.use(express.static(__dirname));

// Route for the Landing Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route for the Login/Signup Page
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// Route for the Dashboard
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

// Start the Express server
app.listen(PORT, () => {
    console.log('----------------------------------------------------');
    console.log(`🚀 Server successfully started!`);
    console.log(`👉 Open your browser and go to: http://localhost:${PORT}`);
    console.log('----------------------------------------------------');
    console.log(`Press Ctrl+C in this terminal to stop the server.`);
});
