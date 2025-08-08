import { Route,Routes } from "react-router-dom"
import Auth from "../pages/Auth"
import Register from "../pages/Register"
import Login from "../pages/Login"
const AuthRoute=()=>{
    return(
    <Routes>
    <Route index element={<Auth />} />
     <Route path="Register" element={<Register></Register>}></Route>
     <Route path="Login" element={<Login></Login>}></Route>
   </Routes>
    )
}
export default AuthRoute;