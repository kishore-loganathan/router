import React from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
const DashBoard = () => {
  return (
    <div>
      Dashboard
      <Link to="overview"> overview</Link>
      <Link to="reports"> reports</Link>
      <Outlet></Outlet>
    </div>
  )
}

export default DashBoard
