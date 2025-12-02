import { useState } from "react";

 function DisableButton() {
  const [disabled, setDisabled] = useState(false);

  return (
    <div>
      <h2> Disable Button on Click</h2>
      <button disabled={disabled} onClick={() => setDisabled(true)}>
        {disabled ? "Disabled" : "Click to Disable"}
      </button>
    </div>
  );
}

export default DisableButton;