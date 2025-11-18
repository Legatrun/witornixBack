const jwt = require('jsonwebtoken');
const User = require('../entities/User');

const login = async (email, password) => {
  // Simulate user search in the database
  const user = new User(1, 'test@example.com', 'hashed_password', 'SUPER_ADMIN');

  if (email !== user.email || password !== 'password') { // Simulate password check
    throw new Error('Invalid credentials');
  }

  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '1h',
  });

  return token;
};

module.exports = {
  login,
};
