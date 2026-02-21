import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../Navbar/nav";
import Nav from "../../FULL Screen Nav/nav";

const Shome = () =>{
    return(
        <div className="min-h-screen bg-[#f4f4e8]">
      <Nav></Nav>
        <Outlet />
        </div>
    )
}
export default Shome 