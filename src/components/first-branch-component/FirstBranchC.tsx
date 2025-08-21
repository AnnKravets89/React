import './FirstBranchC.css';
import {useContext} from "react";
import {ContextTheme} from "../../context/MyContext.tsx";

const FirstBranchC = () => {
    const {theme} = useContext(ContextTheme);

    return (
        <div className={theme}>
            {theme}
        </div>
    );
};

export default FirstBranchC;
