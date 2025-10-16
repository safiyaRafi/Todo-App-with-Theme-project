import React from "react";
import { useTodoStore } from "../store/useTodoStore";

function TodoList() {
  const { todos, toggleTodo, removeTodo } = useTodoStore();

  return (
    <div>
      {todos.length === 0 ? (
        <p>No tasks yet 🎉</p>
      ) : (
        todos.map((todo) => (
          <div
            key={todo.id}
            className={`todo-item ${todo.completed ? "completed" : ""}`}
          >
            <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
            <button onClick={() => removeTodo(todo.id)}>❌</button>
          </div>
        ))
      )}
    </div>
  );
}

export default TodoList;
