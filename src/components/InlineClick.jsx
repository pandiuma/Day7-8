function InlineClick(){
    return(
        <div>
            <h2>Inline Event Handler</h2>
            <button onClick={() => alert("Inline arrow function clicked")}>
                Click Inline
            </button>
        </div>
    );
}

export default InlineClick;