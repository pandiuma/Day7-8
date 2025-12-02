 function KeyPress() {
  return (
    <div>
      <h2> Keyboard Event</h2>
      <input
        type="text"
        placeholder="Press a key..."
        onKeyDown={() => console.log("Key Pressed")}
      />
    </div>
  );
}

export default KeyPress;