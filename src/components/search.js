import "../styles/search.css";
import { IoSearchCircleSharp } from "react-icons/io5";

const Search = () => {
    return(
        <>
            <div className="search_wrapper">
                <div className="search_container">
                    <IoSearchCircleSharp className="search_icon"/>
                    <input type="text" placeholder="Search" className="search_text" />
                </div>
            </div>
        </>
    )
}

export default Search;