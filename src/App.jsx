import { useState } from "react";
import Header from "./components/Header";
import ToDoList from "./components/ToDoList";
import "./components/style.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [editId, setEditId] = useState(null);

  // Add Task
  const addTask = () => {
    if (inputValue.trim() === "") return;

    // ADD DUPLICATE CHECK HERE
    if (tasks.some(task => task.text.toLowerCase() === inputValue.toLowerCase().trim())) {
      alert("Task already exists!");
      return;
    }

    if (editId !== null) {
      // Update existing task
      const updatedTasks = tasks.map((task) =>
        task.id === editId ? { ...task, text: inputValue } : task
      );
      setTasks(updatedTasks);
      setEditId(null);
    } else {
      // Add new task
      const newTask = {
        id: tasks.length + 1,
        text: inputValue,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    setInputValue("");
  };

  // Delete Task
  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id);
    setTasks(filteredTasks);
  };

  // Toggle Complete
  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // Edit Task
  const editTask = (id, text) => {
    setInputValue(text);
    setEditId(id);
  };

  return (
    <div className="app-container">
      <Header />
      <div className="input-section">
        <input type="text" className="task-input" value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} placeholder="Enter a task..."
        />
        <button className="add-btn" onClick={addTask}> {editId !== null ? "Update" : "Add"}</button>
      </div>
      <ToDoList tasks={tasks} deleteTask={deleteTask} toggleTask={toggleTask} editTask={editTask}/>
    </div>
  );
}
export default App;
