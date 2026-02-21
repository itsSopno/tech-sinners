import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Component/Navbar/nav";
import Nav from "./Component/FULL Screen Nav/nav";
const Home = () =>{
    return(
        <>
        <Nav></Nav>
        <Outlet></Outlet>
        </>
    )
}
export default Home 