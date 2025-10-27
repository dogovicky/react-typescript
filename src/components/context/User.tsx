import React, { useState, useContext } from 'react'
import { AuthContext } from './UserContext';

type AuthUser = {
    name: string;
    email: string;
}

const User = () => {
  const userContext = useContext(AuthContext);
  const handleLogin = () => {
    userContext.setUser({
        name: "Dogo",
        email: "example@gmail.com"
     })
  };
  const handleLogout = () => {
    userContext.setUser(null);
  };

  return (
    <div>
        <button onClick={handleLogin}>Login</button>
        <button onClick={handleLogout}>Logout</button>
        <div>User name is {userContext.user?.name}</div>
        <div>User email is {userContext.user?.email}</div>
    </div>
  )
}

export default User