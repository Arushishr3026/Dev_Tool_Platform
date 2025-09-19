import React from "react";
import "../styles/sideBar.css";
import { SiDailydotdev } from "react-icons/si";
import SideBarItems from "./sideBarItems.js";
import WelcomeBlock from "./welcomeBlock.js";

const SideBar = () => {
    return(
        <>
            <div className="side_wrapper">
                <div className="side_bar_container">
                <div className="side_logo">
                    <SiDailydotdev size={40}/>
                     <h1>DEVDOCK</h1>
                </div>
                <div className="side_baar_items d-flex align-items-start">
                    <SideBarItems />
                </div>
                <div className="welcome_container">
                     <WelcomeBlock />
                </div>
                </div>
            </div>
        </>
    )
}

export default SideBar;