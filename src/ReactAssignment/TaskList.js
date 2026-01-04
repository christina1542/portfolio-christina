
import React, { useState } from "react";

export const TaskList=() => {
  // State to manage tasks
  const [tasks, setTasks] = useState([
    { name: "Task 1", status: "done" },
    { name: "Task 2", status: "not done" },
    { name: "Task 3", status: "done" }
  ]);

  // Function to toggle task status
  const toggleStatus = (index) => {
    const updatedTasks = [...tasks];

    updatedTasks[index].status =
      updatedTasks[index].status === "done" ? "not done" : "done";

    setTasks(updatedTasks);
  };

  return (
    <div style={{ width: "300px", margin: "20px auto" }}>
      <h2>Employee Task Management</h2>

      {tasks.map((task, index) => (
        <div
          key={index}
          style={{
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ccc",
            display: "flex",
            justifyContent: "space-between"
          }}
        >
          <div>
            <strong>{task.name}</strong> <br />
            Status: {task.status}
          </div>

          <button onClick={() => toggleStatus(index)}>
            Toggle
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
