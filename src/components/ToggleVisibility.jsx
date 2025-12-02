import { useState } from "react";

 function ToggleVisibility() {
    const [visible, setVisible] = useState(true);

    return (
        <div>
            <h2>Toggle Visibility</h2>

            <button onClick={() => setVisible((prev) => !prev)}> Toggle Paragraph
            </button>

            {visible && <p>This paragraph can be toggled!</p>}
        </div>
    );
}

export default ToggleVisibility;