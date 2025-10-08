// src/auth.js

const AuthService = {
  signup: async (userData) => {
    // Get existing users or empty array
    let users = JSON.parse(localStorage.getItem('users')) || [];

    // Check if email already exists
    const existingUser = users.find(user => user.email === userData.email);
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    // Add new user
    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));

    return { success: true, user: userData };
  },

  login: async (email, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    // Find user by email and password
    const user = users.find(user => user.email === email && user.password === password);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    return { success: true, user };
  },

  logout: () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('loggedInUser');
  }
};

export default AuthService;
