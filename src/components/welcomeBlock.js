import { CgHello } from "react-icons/cg";

const WelcomeBlock = () => {
    return (
        <>
            <div className="welcome_wrapper">
                <div className="welcome_upper">
                    <CgHello size={30}/>
                    <p>Hello !!</p>
                </div>
                <p className="welcome_txt">Welcome to your Personalized Dev Tool Platform</p>
            </div>
        </>
    )
}

export default WelcomeBlock;