import React from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
const Auth = () => {
  return (
    <div>
      <nav>
        <Link to="Login">Login</Link>
        <Link to="Register">Register</Link>
      </nav>

      <Outlet></Outlet>
    </div>
  );
}

export default Auth
