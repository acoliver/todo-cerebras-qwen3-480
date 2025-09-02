/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P05
 * @requirement REQ-001
 */

import { TodoItem } from "../types";

class TodoService {
  private todos: TodoItem[] = [];

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.1
   * @pseudocode lines 11-33 from analysis/pseudocode/todo-service.md
   */
  addTodo(text: string, dueDate?: string): TodoItem {
    // Validate text is not empty [pseudocode line 13]
    if (!text || text.trim() === "")
      throw new Error("Todo text cannot be empty");

    // Create new todo item with unique ID [pseudocode lines 16-23]
    const newItem: TodoItem = {
      id: this.generateUUID(),
      text: text.trim(),
      completed: false,
      dueDate: dueDate || undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Add item to internal list [pseudocode line 26]
    this.todos.push(newItem);

    // Persist to localStorage [pseudocode line 29]
    this.persistTodos();

    // Return new item [pseudocode line 32]
    return newItem;
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.2
   * @pseudocode lines 39-48 from analysis/pseudocode/todo-service.md
   */
  removeTodo(id: string): void {
    // Validate ID exists [pseudocode line 41-42]
    if (!id) throw new Error("Todo ID is required");

    // Filter out todo with matching ID [pseudocode line 44]
    this.todos = this.todos.filter((todo) => todo.id !== id);

    // Persist changes to localStorage [pseudocode line 47]
    this.persistTodos();
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.3
   * @pseudocode lines 54-73 from analysis/pseudocode/todo-service.md
   */
  editTodo(id: string, text: string, dueDate?: string): TodoItem {
    // Validate parameters [pseudocode lines 56-58]
    if (!id) throw new Error("Todo ID is required");
    if (!text || text.trim() === "")
      throw new Error("Todo text cannot be empty");

    // Find todo with matching ID [pseudocode lines 60-62]
    const todoIndex = this.todos.findIndex((item) => item.id === id);
    if (todoIndex === -1) throw new Error("Todo not found");

    // Update todo properties [pseudocode lines 64-67]
    this.todos[todoIndex].text = text.trim();
    this.todos[todoIndex].dueDate = dueDate || undefined;
    this.todos[todoIndex].updatedAt = new Date();

    // Persist changes to localStorage [pseudocode line 69]
    this.persistTodos();

    // Return updated todo [pseudocode line 72]
    return this.todos[todoIndex];
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.4
   * @pseudocode lines 79-95 from analysis/pseudocode/todo-service.md
   */
  toggleTodo(id: string): TodoItem {
    // Validate ID [pseudocode lines 81-82]
    if (!id) throw new Error("Todo ID is required");

    // Find todo item [pseudocode lines 84-85]
    const todoIndex = this.todos.findIndex((item) => item.id === id);
    if (todoIndex === -1) throw new Error("Todo not found");

    // Toggle completed status [pseudocode line 88]
    this.todos[todoIndex].completed = !this.todos[todoIndex].completed;
    this.todos[todoIndex].updatedAt = new Date();

    // Persist changes to localStorage [pseudocode line 92]
    this.persistTodos();

    // Return updated todo [pseudocode line 95]
    return this.todos[todoIndex];
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.5
   * @pseudocode lines 102-109 from analysis/pseudocode/todo-service.md
   */
  getTodos(includeCompleted: boolean): TodoItem[] {
    // Filter todos based on includeCompleted flag [pseudocode lines 104-108]
    if (includeCompleted) {
      return this.todos;
    } else {
      return this.todos.filter((todo) => !todo.completed);
    }
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.5
   * @pseudocode lines 115-127 from analysis/pseudocode/todo-service.md
   */
  reorderTodos(ids: string[]): void {
    // Validate IDs [pseudocode lines 117-118]
    if (!ids || ids.length === 0) throw new Error("Todo IDs are required");

    // Reorder todos based on provided IDs [pseudocode lines 120-124]
    const newTodos: TodoItem[] = [];
    for (const id of ids) {
      const todo = this.todos.find((item) => item.id === id);
      if (!todo) throw new Error(`Todo with ID ${id} not found`);
      newTodos.push(todo);
    }
    this.todos = newTodos;

    // Persist reordered list [pseudocode line 127]
    this.persistTodos();
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.5
   * @pseudocode lines 130-137 from analysis/pseudocode/todo-service.md
   */
  persistTodos(): void {
    // Convert todos to JSON and save to localStorage [pseudocode line 136]
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("todos", JSON.stringify(this.todos));
      }
    } catch (error) {
      // Ignore localStorage errors in environments where it's not available
    }
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.5
   * @pseudocode lines 140-149 from analysis/pseudocode/todo-service.md
   */
  loadTodos(): TodoItem[] {
    // Load todos from localStorage [pseudocode lines 145-147]
    try {
      if (typeof localStorage !== "undefined") {
        const stored = localStorage.getItem("todos");
        if (stored) {
          this.todos = JSON.parse(stored);
        }
      }
    } catch (error) {
      // Ignore localStorage errors in environments where it's not available
    }
    return this.todos;
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Generates a random UUID
   * @plan PLAN-20250901-TODOAI.P05
   * @requirement REQ-001.1
   * @pseudocode lines 16-23 from analysis/pseudocode/todo-service.md
   */
  private generateUUID(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}

export default TodoService;
