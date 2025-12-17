const Friend = require('../models/friends');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// POST /friends/register
const register = async (req, res) => {
  const { username, password, firstName, lastName } = req.body;
  
  // Validate required fields
  if (!username || !password || !firstName || !lastName) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  try {
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const friend = await Friend.create({
      username,
      password: hashedPassword,
      firstName,
      lastName
    });
    
    res.status(201).json({ 
      message: 'User registered successfully',
      username: friend.username 
    });
  } catch (error) {
    // Check if it's a unique constraint violation (username already exists)
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'Username already exists' });
    }
    return res.status(500).json({ error: 'Database error' });
  }
};

// POST /friends/login
const login = async (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  
  try {
    // Find user by username
    const friend = await Friend.findOne({ where: { username } });
    
    // User not found
    if (!friend) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Verify password
    const passwordMatch = await bcrypt.compare(password, friend.password);
    
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid password' });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { username: friend.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.status(200).json({ token });
  } catch (error) {
    return res.status(500).json({ error: 'Database error' });
  }
};

// PUT /friends/edit-profile
const editProfile = async (req, res) => {
  const username = req.user.username;
  const { password, firstName, lastName } = req.body;
  
  try {
    // Find the user
    const friend = await Friend.findOne({ where: { username } });
    
    if (!friend) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Build update object
    const updateData = {};
    
    if (password !== undefined) {
      updateData.password = await bcrypt.hash(password, 10);
    }
    
    if (firstName !== undefined) {
      updateData.firstName = firstName;
    }
    
    if (lastName !== undefined) {
      updateData.lastName = lastName;
    }
    
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }
    
    // Update user
    await friend.update(updateData);
    
    res.status(200).json({ message: 'Profile updated successfully' });
  } catch (error) {
    return res.status(500).json({ error: 'Database error' });
  }
};

// GET /friends/view-profile
const viewProfile = async (req, res) => {
  const username = req.user.username;
  
  try {
    const friend = await Friend.findOne({ 
      where: { username },
      attributes: ['username', 'firstName', 'lastName']
    });
    
    if (!friend) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.status(200).json({
      username: friend.username,
      firstName: friend.firstName,
      lastName: friend.lastName
    });
  } catch (error) {
    return res.status(500).json({ error: 'Database error' });
  }
};

module.exports = {
  register,
  login,
  editProfile,
  viewProfile
};

