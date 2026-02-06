function ToDoList() {
  const tasks = ["Learn React", "Build a project", "Read documentation"];
  
  return (
    <ul className="todo-list">
      {tasks.map((task, index) => (
        <li key={index}>{task}</li>
      ))}
    </ul>
  );
}

export default ToDoList;