import { useState } from "react";

 function DisableButton1() {
    const [disabled, setDisabled] = useState(false);
    const [message, setMessage] = useState("");

    const handleClick = () => {
        setMessage("Button Clicked");
        setDisabled(true);
    };

    return (
        <div>
            <h2>Mini Project 4: Disable After Click</h2>
            <button onClick={handleClick} disabled={disabled}>
                Click Me
            </button>
            {message && <p>{message}</p>}
            <hr />
        </div>
    );
}
export default DisableButton1;