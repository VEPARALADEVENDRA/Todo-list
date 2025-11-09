// import React from "react";
import "./toDoContainer.css";
import ToDo from "../toDo/ToDo.jsx";
import { useState, useEffect, useRef } from "react";

const title = () => {
  return { fontSize: "35px", marginBottom: "20px" };
};
function ToDoContainer() {
  const [task, setTask] = useState("");
  const [toDo, setToDo] = useState([]); //[];
  const [taskNo, setTaskNo] = useState(0);

  const inputRef = useRef();

  function addTask() {
    if (task.trim() !== "") {
      const taskObj = {
        taskNo: taskNo + 1,
        task: task,
        taskDate: new Date().toLocaleDateString(),
      };
      // update ToDo List
      setToDo([taskObj, ...toDo]);

      // Update Task Number
      setTaskNo(taskNo + 1);

      // Clean Input Field
      setTask("");

      // bring focus on input field
      inputRef.current.focus();

      // add task to local storage
      const strigifiedTasks = JSON.stringify([taskObj, ...toDo]);
      localStorage.setItem("todoList", strigifiedTasks);
    } else {
      alert("Invalid input! Please add a string.");
      setTask("");
    }
  }

  useEffect(() => {
    // get tasks from local storage and assign to the toDo state variable

    const todos = JSON.parse(localStorage.getItem("todoList")) || [];

    setToDo(todos);
  }, []);

  function deleteTask(taskNo) {
    const filteredTodos = toDo.filter((item) => {
      if (item.taskNo !== taskNo) {
        return true;
      }
    });

    // update to localstorage
    localStorage.setItem("todoList", JSON.stringify(filteredTodos));

    // update toDO state variable
    setToDo(filteredTodos);
  }

  function updateTodo(taskNo, updatedTask) {
    const updatedTodoList = toDo.map((item) => {
      if (item.taskNo === taskNo) {
        item.task = updatedTask;
        return item;
      }

      return item;
    });

    // update to localstorage
    localStorage.setItem("todoList", JSON.stringify(updatedTodoList));

    // update toDO state variable
    setToDo(updatedTodoList);
  }

  return (
    <>
      <h1 style={title()}>To Do App</h1>

      <div className="taskInputContainer">
        <input
          type="text"
          placeholder="Enter Task"
          className="task"
          name="task"
          value={task}
          ref={inputRef}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.code == "Enter" && addTask()}
        />
        <button className="addButton" onClick={addTask}>
          Add
        </button>
      </div>

      <div className="taskContainer">
        {toDo.map((todo) => (
          <ToDo
            key={todo.taskNo}
            taskNo={todo.taskNo}
            task={todo.task}
            taskDate={todo.taskDate}
            deleteTask={deleteTask}
            updateTodo={updateTodo}
          />
        ))}
      </div>
    </>
  );
}

export default ToDoContainer;
