/**
 * @plan PLAN-20250901-TODOAI.P04
 * @requirement REQ-001.1
 */

import { describe, it, beforeEach, afterEach } from "vitest";
import TodoService from "./todoService";
import { TodoItem } from "../types";

describe("TodoService", () => {
  let todoService: TodoService;

  beforeEach(() => {
    todoService = new TodoService();
  });

  afterEach(() => {
    // Reset service state between tests
    todoService = new TodoService();
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.1
   *
   * @scenario User adds new todo item
   * @given { text: 'Complete project plan' }
   * @when addTodo() is called
   * @then Returns new TodoItem with correct properties
   * @and Item is stored in service
   */
  it("should add a new todo item with text", () => {
    const result = todoService.addTodo("Complete project plan");
    // Verify the transformation from input to output
    expect(result.text).toBe("Complete project plan");
    expect(result.completed).toBe(false);
    // Verify it has an ID field which should be a string
    expect(typeof result.id).toBe("string");
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.1
   *
   * @scenario User adds new todo item with due date
   * @given { text: 'Submit report', dueDate: '2025-09-15T14:00:00Z' }
   * @when addTodo() is called
   * @then Returns new TodoItem with correct properties including dueDate
   * @and Item is stored in service
   */
  it("should add a new todo item with text and due date", () => {
    const result = todoService.addTodo("Submit report", "2025-09-15T14:00:00Z");
    // Verify the transformation
    expect(result.text).toBe("Submit report");
    expect(result.dueDate).toBe("2025-09-15T14:00:00Z");
    expect(result.completed).toBe(false);
    // Verify it has an ID
    expect(typeof result.id).toBe("string");
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.2
   *
   * @scenario User removes existing todo item
   * @given { id: 'uuid-123' }
   * @when removeTodo() is called
   * @then Todo item with matching ID is removed from service
   */
  it("should remove a todo item by ID", () => {
    // First add an item to remove
    const item = todoService.addTodo("Test item");
    expect(todoService.getTodos(true).length).toBe(1);

    // Remove the item
    todoService.removeTodo(item.id);
    expect(todoService.getTodos(true).length).toBe(0);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.3
   *
   * @scenario User edits existing todo item
   * @given { id: 'uuid-123', text: 'Original text' }
   * @when editTodo() is called with new text
   * @then Returns updated TodoItem with new text
   * @and Item is stored with updated properties
   */
  it("should edit an existing todo item text", () => {
    // Add an item first
    const item = todoService.addTodo("Original text");

    // Edit the item
    const updatedItem = todoService.editTodo(item.id, "Updated text");
    expect(updatedItem.text).toBe("Updated text");
    expect(updatedItem.id).toBe(item.id);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.3
   *
   * @scenario User edits existing todo item with due date
   * @given { id: 'uuid-123', text: 'Original text' }
   * @when editTodo() is called with new text and dueDate
   * @then Returns updated TodoItem with new text and dueDate
   * @and Item is stored with updated properties
   */
  it("should edit an existing todo item with due date", () => {
    // Add an item first
    const item = todoService.addTodo("Original text");

    // Edit the item with due date
    const updatedItem = todoService.editTodo(
      item.id,
      "Updated text",
      "2025-09-15T14:00:00Z",
    );
    expect(updatedItem.text).toBe("Updated text");
    expect(updatedItem.dueDate).toBe("2025-09-15T14:00:00Z");
    expect(updatedItem.id).toBe(item.id);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.4
   *
   * @scenario User toggles todo item completion status
   * @given { id: 'uuid-123', completed: false }
   * @when toggleTodo() is called
   * @then Returns TodoItem with completed status set to true
   */
  it("should toggle todo item completion status", () => {
    // Add a todo item
    const item = todoService.addTodo("Test item");
    expect(item.completed).toBe(false);

    // Toggle completion status
    const toggledItem = todoService.toggleTodo(item.id);
    expect(toggledItem.completed).toBe(true);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.5
   *
   * @scenario User requests active todo items only
   * @given { todos: [{ completed: false }, { completed: true }] }
   * @when getTodos(false) is called
   * @then Returns array with only active (not completed) items
   */
  it("should get active todo items only when includeCompleted is false", () => {
    // Add two items, one completed
    const activeItem = todoService.addTodo("Active item");
    const completedItem = todoService.addTodo("Completed item");
    todoService.toggleTodo(completedItem.id);

    // Get active items only
    const activeItems = todoService.getTodos(false);
    expect(activeItems.length).toBe(1);
    expect(activeItems[0].id).toBe(activeItem.id);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.5
   *
   * @scenario User requests all todo items
   * @given { todos: [{ completed: false }, { completed: true }] }
   * @when getTodos(true) is called
   * @then Returns array with all items regardless of completion status
   */
  it("should get all todo items when includeCompleted is true", () => {
    // Add two items, one completed
    const activeItem = todoService.addTodo("Active item");
    const completedItem = todoService.addTodo("Completed item");
    todoService.toggleTodo(completedItem.id);

    // Get all todos
    const allItems = todoService.getTodos(true);
    expect(allItems.length).toBe(2);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P04
   * @requirement REQ-001.5
   *
   * @scenario User reorders todo items
   * @given { todos: [A, B, C] with IDs in that order }
   * @when reorderTodos() is called with [C, A, B] IDs
   * @then Todo list is reordered to match the provided ID sequence
   */
  it("should reorder todo items according to provided ID sequence", () => {
    // Add items in order A, B, C
    const itemA = todoService.addTodo("Item A");
    const itemB = todoService.addTodo("Item B");
    const itemC = todoService.addTodo("Item C");

    // Reorder to C, A, B
    todoService.reorderTodos([itemC.id, itemA.id, itemB.id]);

    const items = todoService.getTodos(true);
    expect(items[0].id).toBe(itemC.id);
    expect(items[1].id).toBe(itemA.id);
    expect(items[2].id).toBe(itemB.id);
  });
});
