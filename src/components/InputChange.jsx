import { useState } from "react";

 function InputChange() {
  const [value, setValue] = useState("");

  return (
    <div>
      <h2>Input Change Event</h2>
      <input
        type="text"
        placeholder="Type something..."
        onChange={(e) => setValue(e.target.value)}
        />
      <p>Current Value: {value}</p>
    </div>
  );
}

export default InputChange;