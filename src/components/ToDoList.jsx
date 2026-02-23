import ToDoItem from "./ToDoItem";
function ToDoList({ tasks, deleteTask, toggleTask, editTask }) {
  return (
    <div className="todo-list">
      {tasks.length === 0 ? ( <p className="empty-message">No tasks available</p> ) : 
       (tasks.map((task) => (
          <ToDoItem
            key={task.id}
            task={task}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            editTask={editTask}
          />
        )))
      }
    </div>
  );
}
export default ToDoList;


// import ToDoItem from "./ToDoItem";
// function ToDoList({ tasks, deleteTask, toggleTask, editTask }) {
//   return (
//     <div>
//       {tasks.length === 0 && <p>No tasks available</p>}

//       {tasks.map((task) => (
//         <ToDoItem
//           key={task.id}
//           task={task}
//           deleteTask={deleteTask}
//           toggleTask={toggleTask}
//           editTask={editTask}
//         />
//       ))}
//     </div>
//   );
// }

// export default ToDoList;
