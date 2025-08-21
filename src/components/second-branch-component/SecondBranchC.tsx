import {useContext} from "react";
import {ContextTheme} from "../../context/MyContext.tsx";

const SecondBranchC = () => {
    const {changeTheme} = useContext(ContextTheme);

    const handlerDark = () => {
        changeTheme('dark');
    }

    const handlerLight = () => {
        changeTheme('light');
    }

    return (
        <div>
            <button onClick={handlerDark}>Dark Theme</button>
            <button onClick={handlerLight}>Light Theme</button>
        </div>
    );
};

export default SecondBranchC;
