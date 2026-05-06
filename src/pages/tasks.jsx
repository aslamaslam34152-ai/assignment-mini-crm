import React, { useState } from "react";
import "./TasksPage.css";

const TasksPage = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Call",
      lead: "Ravi",
      dueDate: "22 Jan",
      status: "Pending",
      assigned: true,
    },
  ]);

  const updateStatus = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id && task.assigned
          ? { ...task, status: "Done" }
          : task
      )
    );
  };
  return (
    <div className="tasks-container">
      <h2> Tasks </h2>

      <div className="tasks-box">
        <h3>Tasks</h3>

        <table className="tasks-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Lead</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.title}</td>
                <td>{task.lead}</td>
                <td>{task.dueDate}</td>
                <td className={task.status === "Done" ? "done" : "pending"}>
                  {task.status}
                </td>
                <td>
                  <button
                    className="done-btn"
                    onClick={() => updateStatus(task.id)}
                    disabled={!task.assigned || task.status === "Done"}
                  >
                    Done
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="note">
        Only assigned users can update task status.
      </p>
    </div>
  );
};

export default TasksPage;