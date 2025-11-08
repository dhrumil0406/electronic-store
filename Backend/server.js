const express = require('express');
const cors = require('cors');
const connectToMongo = require('./connection');
const invetoryRouter = require('./router/Router');

const app = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectToMongo();

// Routes
app.use('/api', invetoryRouter);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});