import { Route, Routes } from "react-router-dom";
import Settings from "../pages/Settings";
import Profile from "../pages/Profile";
import Security from "../pages/Security";
const AuthRoute = () => {
  return (
    <Routes>
        <Route index element={<Settings />} />
        <Route path="profile" element={<Profile></Profile>}></Route>
        <Route path="security" element={<Security></Security>}></Route>
    </Routes>
  );
};
export default AuthRoute;
