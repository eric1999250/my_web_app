const express = require('express');
const app = express();

const PORT = 3000;

// Root route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// New feature route
app.get('/feature', (req, res) => {
    res.send('This is a new feature!');
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server is running at http://localhost:${PORT}`);
});
