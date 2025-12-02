import { useState } from "react";

 function NameForm() {
    const [name, setName] = useState("");
    const [submittedName, setSubmittedName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedName(name);
    };
    return (
        <div>
            <h2>Mini Project 2: Name Form</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button type="submit">Submit</button>
            </form>

            {submittedName && <p>Your name is: {submittedName}</p>}
            <hr />
        </div>
    );
}
export default NameForm;