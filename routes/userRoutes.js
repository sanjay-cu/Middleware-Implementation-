const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Register
router.post('/register', async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ username, password });

    res.status(201).json({
      message: "User Registered Successfully",
      user
    });

  } catch (err) {
    next(err);
  }
});

// Login
router.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user || user.password !== password) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: "Login Successful",
      token
    });

  } catch (err) {
    next(err);
  }
});

// Protected Route
router.get('/profile', auth, (req, res) => {
  res.json({
    message: "Protected Route Accessed",
    user: req.user
  });
});

// Test Error Route
router.get('/error', (req, res, next) => {
  next(new Error("Test Internal Server Error"));
});

module.exports = router;