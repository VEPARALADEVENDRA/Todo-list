/* eslint-disable react/prop-types */
// import React from "react";

import { useState } from "react";

function ToDo(props) {
  const [shouldUpdate, setShouldUpdate] = useState(false);
  const [taskInput, setTaskInput] = useState(props.task);

  function updateTodos() {
    props.updateTodo(props.taskNo, taskInput);

    setShouldUpdate(false);
  }

  return (
    <>
      <div className="todoItem">
        <div
          className="todo"
          style={{ display: shouldUpdate ? "none" : "flex" }}
        >
          <p>{props.taskNo}</p>
          <p>{props.task}</p>
          <p>{props.taskDate}</p>
          <div className="btnGroup">
            <button
              className="editButton"
              onClick={() => setShouldUpdate(true)}
            >
              Edit
            </button>
            <button
              className="deleteButton"
              onClick={() => props.deleteTask(props.taskNo)}
            >
              Delete
            </button>
          </div>
        </div>

        <div
          className="updateContainer"
          style={{ display: shouldUpdate ? "flex" : "none" }}
        >
          <input
            type="text"
            name="todo"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button onClick={updateTodos}>Update</button>
        </div>
      </div>
    </>
  );
}

export default ToDo;
