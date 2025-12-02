function InputFocus() {
  const handleFocus = () => {
    console.log("Input is now focused!");
  };

  return (
    <div>
      <h2>Focus Event Handler</h2>
      <input
        type="text"
        placeholder="Click inside the input..."
        onFocus={handleFocus}
      />
    </div>
  );
}

export default InputFocus;