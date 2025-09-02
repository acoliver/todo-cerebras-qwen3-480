/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001,REQ-002,REQ-003
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001,REQ-002,REQ-003
 */

import React from "react";
import TodoList from "./components/TodoList";
import ChatInterface from "./components/ChatInterface";
import DotMatrixPaper from "./components/DotMatrixPaper";

/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
 * @plan PLAN-20250901-TODOAI.P15
 * @requirement REQ-001,REQ-002,REQ-003
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-001,REQ-002,REQ-003
 * @pseudocode lines 10-15 from analysis/pseudocode/ui-components.md
 */
const App: React.FC = () => {
  // Render TodoList and ChatInterface within DotMatrixPaper [pseudocode line 10-15]
  return (
    <DotMatrixPaper>
      <TodoList />
      <ChatInterface />
    </DotMatrixPaper>
  );
};

export default App;
