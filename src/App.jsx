import { useState } from 'react'
import ClickButton from './components/ClickButton'
import OnClick from './components/OnClick'
import InlineClick from "./components/InlineClick";
import EventObject from "./components/EventObject";
import PassArgument from "./components/PassArgument";
import InputChange from "./components/InputChange";
import FormSubmit from "./components/FormSubmit";
import ToggleVisibility from "./components/ToggleVisibility";
import MouseOver from "./components/MouseOver";
import KeyPress from "./components/KeyPress";
import DisableButton from "./components/DisableButton";
import ClickButton1 from "./components/ClickButton1";
import HoverMessage from "./components/HoverMessage";
import InputFocus from "./components/InputFocus";
import NameForm from "./components/NameForm";
import ToggleParagraph from "./components/ToggleParagraph";
import DisableButton1 from "./components/DisableButton1";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [tasks, setTasks] = useState([]);
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };
    const deleteTask = (index) => {
      setTasks(tasks.filter((_, i) => i !== index));
    };


    return (
      <div style={{ padding: "20px" }}>
        <h1>React Event Handling Examples</h1>
        <h3>Event Handling in React:</h3>
        <p>React lets you add event handlers to your JSX. Event handlers are your own
          functions that will be triggered in response to interactions like clicking, hovering,
          focusing form inputs, and so on. </p>
        <ClickButton />
        <OnClick />
        <InlineClick />
        <EventObject />
        <PassArgument />
        <InputChange />
        <FormSubmit />
        <ToggleVisibility />
        <MouseOver />
        <KeyPress />
        <DisableButton />

        <h2>React Event Handling (Parent & Child Components)</h2>

        <ClickButton1 />
        <HoverMessage />
        <InputFocus />
        <NameForm />
        <ToggleParagraph />
        <DisableButton1 />


        <h1>To-Do List</h1>
        <TodoForm addTask={addTask} />
        <TodoList tasks={tasks} deleteTask={deleteTask} />

      </div>
    );
  }

  export default App;
