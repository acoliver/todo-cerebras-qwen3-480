/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-004,REQ-005
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-004,REQ-005
 */

import express from "express";
import { loadConfig } from "./middleware/configMiddleware";
import * as todoController from "./controllers/todoController";
import AIController from "./controllers/aiController";

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-004
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-004
 * @pseudocode lines 10-30 from analysis/pseudocode/config-service.md
 */
const startServer = () => {
  const app = express();
  const aiController = new AIController();

  // Register middleware [pseudocode line 20]
  app.use(loadConfig);
  app.use(express.json());

  // Serve static frontend files
  app.use(express.static("dist/frontend"));

  // Register routes [pseudocode line 25]
  app.get("/api/todos", todoController.getTodos);
  app.post("/api/todos", todoController.addTodo);
  app.put("/api/todos/:id", todoController.updateTodo);
  app.delete("/api/todos/:id", todoController.deleteTodo);
  app.put("/api/todos/reorder", todoController.reorderTodos);

  app.post("/api/chat/send", aiController.handleSendMessage);
  app.post("/api/chat/new", aiController.handleNewConversation);
  app.get("/api/chat/history", aiController.handleGetHistory);

  // Start server on configured port [pseudocode line 30]
  const PORT = parseInt(process.env.PORT || "3000", 10);
  app.listen(PORT, "localhost", () => {
    console.log(`Server running on port ${PORT}`);
  });

  return app;
};

// Actually start the server
startServer();

export default startServer;
