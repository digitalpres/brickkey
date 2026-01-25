import React, { createContext, useContext, useState, useEffect } from 'react';

// Test credentials for all user types
export const TEST_CREDENTIALS = {
  homeowner: {
    email: 'homeowner@brickkey.com',
    password: 'test123',
    fullName: 'John Smith',
    userType: 'homeowner',
    companyName: null
  },
  builder: {
    email: 'builder@brickkey.com',
    password: 'test123',
    fullName: 'Mike Builder',
    userType: 'builder',
    companyName: 'Smith Construction Ltd'
  },
  professional: {
    email: 'professional@brickkey.com',
    password: 'test123',
    fullName: 'Sarah Surveyor',
    userType: 'professional',
    companyName: 'Property Valuations UK'
  },
  agent: {
    email: 'agent@brickkey.com',
    password: 'test123',
    fullName: 'Emma Estate',
    userType: 'agent',
    companyName: 'Premier Estates'
  },
  buyer: {
    email: 'buyer@brickkey.com',
    password: 'test123',
    fullName: 'Alex Buyer',
    userType: 'buyer',
    companyName: null
  },
  // Universal test account that works for any type
  universal: {
    email: 'test@brickkey.com',
    password: 'test123',
    fullName: 'Test User',
    userType: 'homeowner',
    companyName: null
  }
};

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const storedUser = localStorage.getItem('brickkey_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (email, password, selectedUserType = null) => {
    // Check against all test credentials
    const allCredentials = Object.values(TEST_CREDENTIALS);
    const matchedUser = allCredentials.find(
      cred => cred.email.toLowerCase() === email.toLowerCase() && cred.password === password
    );

    if (matchedUser) {
      // If a specific user type was selected during signup flow, use that
      const userData = {
        ...matchedUser,
        userType: selectedUserType || matchedUser.userType,
        loginTime: new Date().toISOString()
      };
      setUser(userData);
      localStorage.setItem('brickkey_user', JSON.stringify(userData));
      return { success: true, user: userData };
    }

    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (formData) => {
    // For demo purposes, create a new user session
    const userData = {
      email: formData.email,
      fullName: formData.fullName,
      userType: formData.userType,
      companyName: formData.companyName || null,
      loginTime: new Date().toISOString()
    };
    setUser(userData);
    localStorage.setItem('brickkey_user', JSON.stringify(userData));
    return { success: true, user: userData };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('brickkey_user');
  };

  const updateUserType = (newType) => {
    if (user) {
      const updatedUser = { ...user, userType: newType };
      setUser(updatedUser);
      localStorage.setItem('brickkey_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isLoading, 
      login, 
      signup, 
      logout, 
      updateUserType,
      isAuthenticated: !!user 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
