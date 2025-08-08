import AuthRoute from "./AuthRoute";
import DashBoardRoute from "./DashBoardRoute";
import SettingsRoute from "./SettingsRoute"
const Routers=()=>{
    return [
      {
        path: "/auth/*",
        element: <AuthRoute />,
      },
      {
        path: "/dashboard/*",
        element: <DashBoardRoute />,
      },
      {
        path: "/settings/*",
        element: <SettingsRoute />,
      },
    ];
}
export default Routers;