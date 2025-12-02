import { useState } from "react";

 function FormSubmit() {
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setSubmitted(e.target.elements.inputValue.value);
  };

   return (
    <div>
      <h2> Form Submit + Prevent Default</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="inputValue" placeholder="Enter text" />
        <button type="submit">Submit</button>
      </form>

      <p>Submitted Value: {submitted}</p>
    </div>
  );
}

export default FormSubmit;