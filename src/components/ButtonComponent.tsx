import {memo} from "react";

const ButtonComponent = memo(({onClick}) => {

    return <button onClick={onClick}>Counter</button>


});
export default ButtonComponent;
