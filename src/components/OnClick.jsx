const OnClick = () =>{
    const handleClick = () =>{
        alert("Button Clicked");
    };
    return(
        <>
        <h3>Function Binding in Functional Components</h3>
        <button onClick={handleClick}>Click</button>
        </>
    );
}

export default OnClick;