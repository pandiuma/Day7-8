function HoverMessage() {
  const handleHover = () => {
    console.log("Mouse is hovering over the button!");
  };

  return (
    <div>
      <h2>Hover Event Handler</h2>
      <button onMouseOver={handleHover}>Hover Over Me</button>
    </div>
  );
}

export default HoverMessage;