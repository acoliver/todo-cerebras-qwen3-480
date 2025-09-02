/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
 * @plan PLAN-20250901-TODOAI.P14
 * @requirement REQ-001
 */

import React, { useState } from "react";
import { TodoItem } from "../types";
import TodoItemComponent from "./TodoItem";

interface TodoListProps {
  todos?: TodoItem[];
}

const TodoList: React.FC<TodoListProps> = ({ todos = [] }) => {
  // State for todo items and show completed filter
  const [todoItems, setTodoItems] = useState<TodoItem[]>(todos);
  const [showCompleted, setShowCompleted] = useState<boolean>(false);
  const [newTodoText, setNewTodoText] = useState<string>("");
  const [newTodoDueDate, setNewTodoDueDate] = useState<string>("");

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.1
   * @pseudocode lines 26-42 from analysis/pseudocode/ui-components.md
   */
  const handleAddTodo = async (text: string, dueDate?: string) => {
    // Validate input
    if (!text) return;

    try {
      // Call backend API to add todo
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, dueDate }),
      });

      // Get new todo from response
      const newTodo = await response.json();

      // Update state with new todo
      setTodoItems([...todoItems, newTodo]);
    } catch (error) {
      // Error handling will be implemented in a later phase
      throw error;
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.2
   * @pseudocode lines 48-57 from analysis/pseudocode/ui-components.md
   */
  const handleRemoveTodo = async (id: string) => {
    // Validate ID
    if (!id) return;

    try {
      // Call backend API to remove todo
      await fetch(`/api/todos/${id}`, { method: "DELETE" });

      // Update state by filtering out removed todo
      setTodoItems(todoItems.filter((todo) => todo.id !== id));
    } catch (error) {
      // Error handling will be implemented in a later phase
      throw error;
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.4
   * @pseudocode lines 63-79 from analysis/pseudocode/ui-components.md
   */
  const handleToggleTodo = async (id: string) => {
    // Validate ID
    if (!id) return;

    try {
      // Call backend API to toggle todo
      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed: !todoItems.find((todo) => todo.id === id)?.completed,
        }),
      });

      // Get updated todo from response
      const updatedTodo = await response.json();

      // Update state with toggled todo
      setTodoItems(
        todoItems.map((todo) => (todo.id === id ? updatedTodo : todo)),
      );
    } catch (error) {
      // Error handling will be implemented in a later phase
      throw error;
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.5
   * @pseudocode lines 85-95 from analysis/pseudocode/ui-components.md
   */
  const handleFilterToggle = () => {
    setShowCompleted(!showCompleted);
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.3
   * @pseudocode lines 85-95 from analysis/pseudocode/ui-components.md
   */
  const handleReorderTodos = async (ids: string[]) => {
    try {
      // Call backend API to reorder todos
      await fetch("/api/todos/reorder", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      });

      // Update UI order
      setTodoItems(
        ids
          .map((id) => todoItems.find((todo) => todo.id === id)!)
          .filter((item) => item !== undefined),
      );
    } catch (error) {
      // Error handling will be implemented in a later phase
      throw error;
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-003.4
   * @pseudocode lines 100-102 from analysis/pseudocode/ui-components.md
   */
  // Render todo list with TodoItem components
  const filteredTodos = showCompleted
    ? todoItems
    : todoItems.filter((todo) => !todo.completed);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAddTodo(newTodoText, newTodoDueDate || undefined);
    setNewTodoText("");
    setNewTodoDueDate("");
  };

  return (
    <div className="todo-list">
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          placeholder="Enter new todo..."
        />
        <input
          type="date"
          value={newTodoDueDate}
          onChange={(e) => setNewTodoDueDate(e.target.value)}
        />
        <button type="submit">Add Todo</button>
      </form>
      {filteredTodos.map((todo) => (
        <TodoItemComponent
          key={todo.id}
          todo={todo}
          onRemove={handleRemoveTodo}
          onToggle={handleToggleTodo}
        />
      ))}
    </div>
  );
};

export default TodoList;
