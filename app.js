const express = require('express');
const path = require('path'); // Fixed: required the path module
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
// Middleware
app.use(express.static(path.join(__dirname, 'public')));

// Auto-inject currentPath into all EJS templates
app.use((req, res, next) => {
    res.locals.currentPath = req.path;
    next();
});

// Routes
app.get('/', (req, res) => res.render('Home', { page_name: 'Home' }));


// Start the Express server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
