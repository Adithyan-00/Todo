import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {AddTodo , DeleteTodo} from "./store"


function Counter() {
  const [input, setInput] = useState("");
  const todos = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (input.trim() !== "") {
      dispatch(AddTodo(input));
      setInput("");
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2></h2>

      <input
        type="text"
        placeholder="Enter todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>

      <ul style={{ listStyle: "none", marginTop: "20px" }}>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo.text}
            <button onClick={() => dispatch(DeleteTodo(index))}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Counter;
