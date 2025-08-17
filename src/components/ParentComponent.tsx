import ButtonComponent from "./ButtonComponent.tsx";
import {useCallback, useState} from "react";

const ParentComponent = () => {
    const [count, setCount] = useState(0);

    // useCallback to cache function
    const handleClick = useCallback(() => {
        setCount(count + 1);

        return () => {
            console.error(count);
        }
    }, [count]); //update function if count has changed

    return (
        <div>
            <p>Counter: {count}</p>
            {/*// ButtonComponent will not render until dependencies change*/}
            <ButtonComponent onClick={handleClick}/>
        </div>
    );
};

export default ParentComponent;
