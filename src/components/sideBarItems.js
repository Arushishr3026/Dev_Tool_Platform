import { AiFillHome } from "react-icons/ai";
import { FaUser, FaDatabase } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { TbHelpTriangleFilled } from "react-icons/tb";
import { SiFunimation, SiSpringsecurity, SiNextui,SiWebtrees } from "react-icons/si";
import { TbClipboardText } from "react-icons/tb";

const SideBarItems = () => {
    return(
        <>
            <div className="side_item">
                <p>Menu</p>
                <div className="side_list">
                    <div className="side_list_item"><AiFillHome className="side_icon"/> <span className="side_list_text">Home</span></div>
                    <div className="side_list_item"><TbClipboardText className="side_icon"/> <span className="side_list_text">Code Utilities</span></div>
                    <div className="side_list_item"><SiWebtrees className="side_icon"/> <span className="side_list_text">Web Tools</span></div>
                    <div className="side_list_item"><SiNextui className="side_icon"/> <span className="side_list_text">UI Helpers</span></div>
                    <div className="side_list_item"><SiSpringsecurity className="side_icon"/> <span className="side_list_text">Security</span></div>
                    <div className="side_list_item"><FaDatabase className="side_icon"/> <span className="side_list_text">Data</span></div>
                    <div className="side_list_item"><SiFunimation className="side_icon"/> <span className="side_list_text">Fun Tools</span></div>
                </div>
            </div>
            <div className="side_item">
                <p>General</p>
                <div className="side_list">
                    <div className="side_list_item"><FaUser className="side_icon"/> <span className="side_list_text">Profile</span></div>
                    <div className="side_list_item"><FiLogOut className="side_icon"/> <span className="side_list_text">Logout</span></div>
                    <div className="side_list_item"><TbHelpTriangleFilled className="side_icon"/> <span className="side_list_text">Help</span></div>
                </div>
            </div>
        </>
    )

}

export default SideBarItems;