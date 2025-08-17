import {useState} from "react";

const TextComponent = () => {
    const [text, setText] = useState('');


    return (
        <div>

            <input type="text"
                   value={text}
                   onChange={(e) => setText(e.target.value)}
                   placeholder={'typing something'}/>
            <p>Text: {text}</p>

        </div>
    );
};

export default TextComponent;
