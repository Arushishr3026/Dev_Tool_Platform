import { AiFillHome } from "react-icons/ai";
import { FaUser, FaDatabase } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { TbHelpTriangleFilled } from "react-icons/tb";
import { SiFunimation, SiSpringsecurity, SiNextui, SiWebtrees } from "react-icons/si";
import { TbClipboardText } from "react-icons/tb";

const SideBarItems = () => {
    return (
        <>
            <div className="side_item">
                <p>Menu</p>
                <div className="side_list nav flex-column nav-pills" id="v-pills-tab" role="tablist" aria-orientation="vertical">
                    <button className="active side_list_item" id="v-pills-home-tab" data-bs-toggle="pill" data-bs-target="#v-pills-home" type="button" role="tab" aria-controls="v-pills-home" aria-selected="true" >
                        <AiFillHome className="side_icon" />
                        <span className="side_list_text">Home</span>
                    </button>
                    <button className="side_list_item" id="v-pills-utility-tab" data-bs-toggle="pill" data-bs-target="#v-pills-utility" type="button" role="tab" aria-controls="v-pills-utility" aria-selected="false">
                        <TbClipboardText className="side_icon" /> 
                        <span className="side_list_text">Code Utilities</span>
                    </button>
                    <button className="side_list_item" id="v-pills-tool-tab" data-bs-toggle="pill" data-bs-target="#v-pills-tool" type="button" role="tab" aria-controls="v-pills-tool" aria-selected="false">
                        <SiWebtrees className="side_icon" /> 
                        <span className="side_list_text">Web Tools</span>
                    </button>
                    <button className="side_list_item" id="v-pills-helper-tab" data-bs-toggle="pill" data-bs-target="#v-pills-helper" type="button" role="tab" aria-controls="v-pills-helper" aria-selected="false">
                        <SiNextui className="side_icon" /> 
                        <span className="side_list_text">UI Helpers</span>
                    </button>
                    <button className="side_list_item" id="v-pills-security-tab" data-bs-toggle="pill" data-bs-target="#v-pills-security" type="button" role="tab" aria-controls="v-pills-security" aria-selected="false">
                        <SiSpringsecurity className="side_icon" /> 
                        <span className="side_list_text">Security</span>
                    </button>
                    <button className="side_list_item" id="v-pills-data-tab" data-bs-toggle="pill" data-bs-target="#v-pills-data" type="button" role="tab" aria-controls="v-pills-data" aria-selected="false">
                        <FaDatabase className="side_icon" /> 
                        <span className="side_list_text">Data</span>
                    </button>
                    <button className="side_list_item" id="v-pills-fun-tab" data-bs-toggle="pill" data-bs-target="#v-pills-fun" type="button" role="tab" aria-controls="v-pills-fun" aria-selected="false">
                        <SiFunimation className="side_icon" /> 
                        <span className="side_list_text">Fun Tools</span>
                    </button>
                <p>General</p>
                    <button className="side_list_item" id="v-pills-profile-tab" data-bs-toggle="pill" data-bs-target="#v-pills-profile" type="button" role="tab" aria-controls="v-pills-profile" aria-selected="false">
                        <FaUser className="side_icon" /> 
                        <span className="side_list_text">Profile</span>
                    </button>
                    <button className="side_list_item" id="v-pills-logout-tab" data-bs-toggle="pill" data-bs-target="#v-pills-logout" type="button" role="tab" aria-controls="v-pills-logout" aria-selected="false">
                        <FiLogOut className="side_icon" /> 
                        <span className="side_list_text">Logout</span>
                    </button>
                    <button className="side_list_item" id="v-pills-help-tab" data-bs-toggle="pill" data-bs-target="#v-pills-help" type="button" role="tab" aria-controls="v-pills-help" aria-selected="false">
                        <TbHelpTriangleFilled className="side_icon" />
                         <span className="side_list_text">Help</span>
                    </button>
                </div>
            </div>
        </>
    )

}

export default SideBarItems;