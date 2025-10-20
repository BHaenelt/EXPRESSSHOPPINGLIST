const express = require('express'); // Import the Express framework
const app = express(); // Create an instance of an Express application
const itemsRoute= require('./routes/items'); // Import the items route module

app.use(express.json()); // Middleware to parse JSON request bodies
app.use(`/items`, itemsRoute); // Use the items route for handling requests to /items
//endpoints AKA routes


app.get('/', (req, res) => {
  res.send('Welcome to the Shopping List API! Go to /items to see items.');
});


module.exports = app; // Export the app for use in other files
