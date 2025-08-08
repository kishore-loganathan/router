import React, { useContext } from "react";
import { SidebarContext } from "./SidebarContextProvider";
const SideBar = ({children}) => {
  const { Open } = useContext(SidebarContext);
  return (
    <div
      className={`h-screen bg-white transition-all duration-300 ${
        Open ? "w-40" : "w-0"
      }`}
    >
      {Open && <div className="p-4">{children}
      </div>}
    </div>
  );
};

export default SideBar;
