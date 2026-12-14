import {Outlet} from "@tanstack/react-router";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";


function MainLayouts(){
    return(
        <>
        <Navbar />
        <Outlet />
        <Footer />
        </>
    )

    

}

export default MainLayouts;