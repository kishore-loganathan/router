import React, { createContext, useState } from "react";
export const SidebarContext = createContext();
const SidebarContextProvider = ({ children }) => {
  const [Open, SetOpen] = useState(false);
  const trigger = () => {
    SetOpen((prev) => !prev);
  };
  return (
    <SidebarContext.Provider value={{ Open, trigger }}>
      {children}
    </SidebarContext.Provider>
  );
};
export default SidebarContextProvider;
