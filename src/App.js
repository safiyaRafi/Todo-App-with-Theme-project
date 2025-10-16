import React from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import ThemeToggle from "./components/ThemeToggle";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <header className="header">
          <h1>📝 Todo App with Themes</h1>
          <ThemeToggle />
        </header>
        <TodoInput />
        <TodoList />
      </div>
    </ThemeProvider>
  );
}

export default App;
