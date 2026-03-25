import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const toggleTask = (index) => {
    setTasks(
      tasks.map((t, i) =>
        i === index ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <>
      {/* HEADER */}
      <header className="header">📝 Todo App</header>

      {/* MAIN CONTAINER */}
      <div className="container">
        <div className="todo-box">
          <div className="input-box">
            <input
              type="text"
              placeholder="Enter a task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
            />
            <button onClick={addTask}>Add</button>
          </div>

          <ul>
            {tasks.map((t, index) => (
              <li key={index} className={t.completed ? "done" : ""}>
                <span onClick={() => toggleTask(index)}>{t.text}</span>
                <button onClick={() => deleteTask(index)}>❌</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
