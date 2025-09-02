/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001
 */

import { Request, Response } from "express";
import { TodoItem } from "../types";
import TodoService from "../services/todoService";

const todoService = new TodoService();

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001.1
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001.1
 * @pseudocode lines 10-15 from analysis/pseudocode/ui-components.md
 */
export const getTodos = async (req: Request, res: Response) => {
  try {
    // Get all todos from todoService [pseudocode line 10]
    const todos = todoService.getTodos(true);

    // Return todos as JSON response [pseudocode line 15]
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: "Failed to retrieve todos" });
  }
};

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001.2
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001.2
 * @pseudocode lines 25-30 from analysis/pseudocode/ui-components.md
 */
export const addTodo = async (req: Request, res: Response) => {
  try {
    const { text, dueDate } = req.body;

    // Validate input [pseudocode line 25]
    if (!text) {
      return res.status(400).json({ error: "Todo text is required" });
    }

    // Add todo through todoService [pseudocode line 26-30]
    const newTodo = todoService.addTodo(text, dueDate);

    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: "Failed to add todo" });
  }
};

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001.3
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001.3
 * @pseudocode lines 55-65 from analysis/pseudocode/ui-components.md
 */
export const updateTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { text, dueDate, completed } = req.body;

    // Validate ID [pseudocode line 55]
    if (!id) {
      return res.status(400).json({ error: "Todo ID is required" });
    }

    // Validate input [pseudocode line 56]
    if (!text && completed === undefined) {
      return res
        .status(400)
        .json({ error: "Todo text or completed status is required" });
    }

    // Edit todo through todoService [pseudocode line 57-65]
    const updatedTodo = todoService.editTodo(id, text, dueDate);

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: "Failed to update todo" });
  }
};

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001.4
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001.4
 * @pseudocode lines 35-40 from analysis/pseudocode/ui-components.md
 */
export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Validate ID [pseudocode line 35]
    if (!id) {
      return res.status(400).json({ error: "Todo ID is required" });
    }

    // Remove todo through todoService [pseudocode line 36-40]
    todoService.removeTodo(id);

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete todo" });
  }
};

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001.5
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001.5
 * @pseudocode lines 80-95 from analysis/pseudocode/ui-components.md
 */
export const reorderTodos = async (req: Request, res: Response) => {
  try {
    const { ids } = req.body;

    // Validate input [pseudocode line 80]
    if (!ids || !Array.isArray(ids)) {
      return res.status(400).json({ error: "Todo IDs array is required" });
    }

    // Reorder todos through todoService [pseudocode line 85-95]
    todoService.reorderTodos(ids);

    res.status(200).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to reorder todos" });
  }
};
