import Menu from "../components/menu-components/Menu.tsx";
import {Outlet} from "react-router-dom";

const MainLayout = () => {
    return (
        <div>
        <Menu/>
            <hr/>
        <Outlet/>
        </div>
    );
};

export default MainLayout;
