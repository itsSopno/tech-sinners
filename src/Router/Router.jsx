import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../Home";
import From from "../Component/Navbar/Project/form";
import Shome from "../Component/Social/SHOME/home";
import Belli from "../Component/Social/BODY/body";


const Router = createBrowserRouter([
{
    path : "/",
    element : <Home></Home>,
    children :[
        {
            index : true,
            element : <App></App>,
        },{
            path : "/pro-form",
            element : <From></From>
        },
    ]
},{
    path : "/social",
    element : <Shome></Shome>,
    children : [
        {
            index : true , 
            element : <Belli></Belli>,
        }
    ]
}
])
export default Router