import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Routers from "./Routes";
import Navbar from "./Components/Navbar";
import SideBar from "./Components/SideBar";

const App = () => {
  return (
    <div className="bg-gray-100 h-screen flex flex-col">
      <BrowserRouter>
        <Navbar />
        <div className="flex flex-1">
          <SideBar/>
          <div className="flex-1 p-4">
            <Routes>
              {Routers().map((m) => (
                <Route key={m.path} path={m.path} element={m.element} />
              ))}
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </div>
  );
};

export default App;
