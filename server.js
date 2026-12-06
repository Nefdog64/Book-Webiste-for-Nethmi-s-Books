
const express = require('express');
const path = require('path');
const logger = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Routes

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Express Server'
    });
});

// Health check route
app.get('/api/health', (req, res) => {
    console.log('Health check endpoint hit');
    console.log(`Host: ${req.host} Port: ${req.hostname}`);

    res.json({
        status: 'OK',
        timestamp: new Date()
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        error: 'Internal Server Error'
    });
});

// Start server when running directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
        console.log('Type Ctrl+C to shut down the web server');
    });
}

// Export app for automated testing
module.exports = app;

