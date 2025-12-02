 function MouseOver() {
  return (
    <div>
      <h2> Mouse Over Event</h2>
      <button onMouseOver={() => console.log("Mouse Over")}>
        Hover Over Me
      </button>
    </div>
  );
}

export default MouseOver;