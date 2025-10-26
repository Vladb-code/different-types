import { useState } from "react";

const TaskList = () => {
  const [tasks, setTasks] = useState(["Купить хлеб", "Погулять с собакой"]);
  const [inputValue, setInputValue] = useState("");
  const handlePlusTask = () => {
    if (inputValue.trim() !== "") {
      setTasks((prevTasks) => [...prevTasks, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleMinusTask = () => {
    setTasks((prevTasks) => prevTasks.slice(0, -1));
  };

  return (
    <>
      <div>
        <h1>Список задач</h1>
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handlePlusTask();
          }}
          placeholder="Введите новую задачу"
        />
        <button onClick={handlePlusTask}>"Добавить задачу"</button>
        <button onClick={handleMinusTask}>"Удалить задачу"</button>
      </div>
    </>
  );
};

export default TaskList;
