function ClickButton1() {
  function handleClick() {
    alert("Button was clicked!");
  }

  return (
    <div>
      <h2>Mini Project 1: Click Event Handler</h2>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default ClickButton1;