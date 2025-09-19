import Search from "./search";
import SideBar from "./sideBar";
import '../styles/home.css';
import SideContents from "./sideContents";

const HomePage = () => {
    return (
        <>
            <div className="home_wrapper">
                <SideBar />
                <div className="main_content">
                    <Search />
                    <SideContents />
                </div>
            </div>
        </>
    )
}

export default HomePage;
