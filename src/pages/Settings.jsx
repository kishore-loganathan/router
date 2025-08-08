import React from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
const Settings = () => {
  return (
    <div>
      settings
      <Link to="security">security</Link>
      <Link to="profile">profile</Link>
      <Outlet></Outlet>
    </div>
  );
}

export default Settings
