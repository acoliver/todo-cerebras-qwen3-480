/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
 * @plan PLAN-20250901-TODOAI.P14
 * @requirement REQ-001
 */

import React, { useState } from "react";
import { TodoItem as TodoItemType } from "../types";

interface TodoItemProps {
  todo: TodoItemType;
  onRemove?: (id: string) => void;
  onEdit?: (id: string) => void;
  onToggle?: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  onRemove,
  onEdit,
  onToggle,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || "");

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.4
   * @pseudocode lines 1-5 from analysis/pseudocode/ui-components.md
   */
  const handleToggle = () => {
    if (onToggle) {
      onToggle(todo.id);
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.2
   * @pseudocode lines 1-5 from analysis/pseudocode/ui-components.md
   */
  const handleRemove = () => {
    if (onRemove) {
      onRemove(todo.id);
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.3
   * @pseudocode lines 1-5 from analysis/pseudocode/ui-components.md
   */
  const handleEdit = () => {
    setIsEditing(true);
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.3
   * @pseudocode lines 1-5 from analysis/pseudocode/ui-components.md
   */
  const handleSave = async () => {
    // Validate input
    if (!editText.trim()) return;

    try {
      // Call backend API to edit todo
      const response = await fetch(`/api/todos/${todo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: editText,
          dueDate: editDueDate || undefined,
        }),
      });

      // Get updated todo from response
      const updatedTodo = await response.json();

      // Reset editing state
      setIsEditing(false);

      // Update todo in UI
      if (onEdit) {
        onEdit(todo.id);
      }
    } catch (error) {
      // Error handling will be implemented in a later phase
      throw error;
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-001.3
   * @pseudocode lines 1-5 from analysis/pseudocode/ui-components.md
   */
  const handleCancel = () => {
    setIsEditing(false);
    setEditText(todo.text);
    setEditDueDate(todo.dueDate || "");
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-003.1
   * @pseudocode lines 1-5 from analysis/pseudocode/ui-components.md
   */
  return (
    <div className="todo-item" draggable>
      {isEditing ? (
        <div className="todo-edit">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          <input
            type="date"
            value={editDueDate}
            onChange={(e) => setEditDueDate(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      ) : (
        <div className="todo-display">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggle}
          />
          <span className={todo.completed ? "completed" : ""}>{todo.text}</span>
          {todo.dueDate && (
            <span className="due-date">
              Due: {new Date(todo.dueDate).toLocaleDateString()}
            </span>
          )}
          <button onClick={handleEdit}>Edit</button>
          <button onClick={handleRemove}>Remove</button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
