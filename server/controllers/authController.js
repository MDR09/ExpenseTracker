const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

// Register user
exports.register = async (req, res) => {
  try {
    // Accept either `username` or `name` from the client for compatibility
    const { email, password, name, username } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Normalize
    const emailNorm = email.toLowerCase().trim();
    // Derive a username value: prefer provided `username`, then `name`, then email local-part
    const usernameValue = (username || name || emailNorm.split('@')[0]).toString().toLowerCase().trim();

    // Check if email or username exists
    const existing = await User.findOne({ $or: [{ email: emailNorm }, { username: usernameValue }] });
    if (existing) {
      return res.status(400).json({ message: 'User with that email or username already exists' });
    }

    // Create user with explicit username field to avoid null index collisions
    const user = new User({ email: emailNorm, password, name: name || usernameValue, username: usernameValue });
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        username: user.username,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    // Detect duplicate key errors and return a clean message
    if (error && error.code === 11000) {
      return res.status(400).json({ message: 'Duplicate key error - username or email already exists' });
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Logout (just clear token on client side)
exports.logout = (req, res) => {
  res.status(200).json({ message: 'Logout successful' });
};

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Check if an email already exists (used by client-side registration validation)
exports.checkEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ message: 'Email is required' });
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    return res.status(200).json({ exists: !!user });
  } catch (error) {
    console.error('checkEmail error:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};
