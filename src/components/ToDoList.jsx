function ToDoList() {
  const tasks = ["Learn React", "Build a Project", "Read Documentation"];
  
  return (
    <ul className="todo-list">
      {tasks.map((task, index) => (
        <li key={index}>{task}</li>
      ))}
    </ul>
  );
}

export default ToDoList;