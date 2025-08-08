import React from 'react'
import { Routes,Route } from 'react-router-dom'
import DashBoard from '../pages/DashBoard'
import OverView from '../pages/OverView'
import Reports from '../pages/Reports'
const DashBoardRoute = () => {
  return (
<Routes>
        <Route index element={<DashBoard />} />
         <Route path='overview' element={<OverView/>}></Route>
         <Route path='reports' element={<Reports/>}></Route>
</Routes>
  )
}

export default DashBoardRoute
