import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState(localStorage.getItem('token_ctx') || '');
  const [userProfile, setUserProfile] = useState(null);

  const processIdentityLogin = (receivedToken, profileMetadata) => {
    localStorage.setItem('token_ctx', receivedToken);
    setAuthToken(receivedToken);
    setUserProfile(profileMetadata);
  };

  const processIdentityLogout = () => {
    localStorage.removeItem('token_ctx');
    setAuthToken('');
    setUserProfile(null);
  };

  return (
    <AuthContext.Provider value={{ authToken, userProfile, processIdentityLogin, processIdentityLogout }}>
      {children}
    </AuthContext.Provider>
  );
};