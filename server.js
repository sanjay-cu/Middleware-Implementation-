require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Built-in middleware
app.use(express.json());

// Custom Logger Middleware
app.use(logger);

// Routes
app.use('/api/users', userRoutes);

// Error Handling Middleware (Always Last)
app.use(errorHandler);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log("MongoDB Error:", err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});