import { useState } from "react";

 function ToggleParagraph() {
    const [show, setShow] = useState(true);

    const toggle = () => {
        setShow(!show);
    };

    return (
        <div>
            <h2>Mini Project 3: Show/Hide Paragraph</h2>
            <button onClick={toggle}>
                {show ? "Hide" : "Show"} Paragraph
            </button>
            {show && <p>This is a paragraph that can be toggled.</p>}
            <hr />
        </div>
    );
}
export default ToggleParagraph;