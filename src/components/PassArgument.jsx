function PassArgument(){
    const greet = (name) => {
        alert("Hello, " + name);
    };
    return(
        <div>
            <h3>Passing Argument</h3>
            <button onClick={ () => greet("John")}>Greet John</button>
        </div>
    );
}

export default PassArgument;