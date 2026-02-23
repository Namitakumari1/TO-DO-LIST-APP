function ToDoItem({ task, deleteTask, toggleTask, editTask }) {
  return (
    <div className="todo-item">
      <span className={`task-text ${task.completed ? "completed" : ""}`}>
        {task.text}
      </span>
      <div className="button-group">
        <button className="complete-btn" onClick={() => toggleTask(task.id)}>
          Complete
        </button>
        <button className="edit-btn" onClick={() => editTask(task.id, task.text)}>
          Edit
        </button>
        <button className="delete-btn" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
export default ToDoItem;
