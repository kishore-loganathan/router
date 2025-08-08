import React, { useContext } from "react";
import NavbarComponents from "./NavbarComponents";
import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { SidebarContext } from "./SidebarContextProvider";

const Navbar = () => {
  const { trigger } = useContext(SidebarContext);

  return (
    <div className="h-10 bg-white flex items-center justify-between px-4">
      <button onClick={trigger}>
        <FaBars />
      </button>
      <nav className="flex gap-10">
        {NavbarComponents().map((m) => (
          <NavLink key={m.path} to={m.path}>
            {m.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;
