import {useMemo, useState} from "react";
import TextComponent from "./TextComponent.tsx";

const CounterComponent = () => {
    const [counter, setCounter] = useState(0);


    const calcul = (num: number) => {
        return num * 2;
    }

    // useMemo calls calcul only when count changes
    const doubled = useMemo(() => calcul(counter), [counter]);

    return (
        <div>
            <p>Counter: {counter}</p>
            <p>Double value: {doubled}</p>

            <button onClick={() => setCounter(counter + 1)}>Doubled</button>
            <TextComponent/>
        </div>
    );
};

export default CounterComponent;
