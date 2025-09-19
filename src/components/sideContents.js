import LandingPage from "./landingPage";

const SideContents = () => {

    const activeItems = [
        {id: 1, class_name: "home", value: <LandingPage />},
        {id: 2, class_name: "utility", value: "Code Utilities"},
        {id: 3, class_name: "tool", value: "Web Tools"},
        {id: 4, class_name: "helper", value: "UI Helpers"},
        {id: 5, class_name: "security", value: "security"},
        {id: 6, class_name: "data", value: "Data"},
        {id: 7, class_name: "fun", value: "Fun Tools"},
        {id: 8, class_name: "profile", value: "Profile"},
        {id: 9, class_name: "logout", value: "Logout"},
        {id: 10, class_name: "help", value: "Help"},
    ];

    return (
        <>
            <div className="tab-content side_tab_content" id="v-pills-tabContent">
                {activeItems.map((item, index) => (
                    <div
                        key={item?.id}
                        className={`tab-pane fade ${index === 0 ? "show active" : ""}`}
                        id={`v-pills-${item.class_name}`}
                        role="tabpanel"
                        aria-labelledby={`v-pills-${item.class_name}-tab`}
                    >
                        {item.value}
                    </div>
                ))}
            </div>
        </>
    )
}

export default SideContents;