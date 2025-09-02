/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P03
 * @requirement REQ-001
 */

// Todo item type
export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  dueDate?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Chat message type
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

// Configuration type
export interface Config {
  API_KEY_FILE: string;
  PORT: number;
}

// History event types
export enum HistoryEventType {
  MESSAGE_ADDED = "messageAdded",
  MESSAGE_UPDATED = "messageUpdated",
  MESSAGE_DELETED = "messageDeleted",
  HISTORY_CLEARED = "historyCleared",
  STATE_CHANGED = "stateChanged",
  TURN_STARTED = "turnStarted",
  TURN_COMPLETED = "turnCompleted",
  TURN_ABORTED = "turnAborted",
  TOOL_CALLS_ADDED = "toolCallsAdded",
  TOOL_CALLS_ABORTED = "toolCallsAborted",
  TOOL_RESPONSES_COMMITTED = "toolResponsesCommitted",
  TOOL_EXECUTION_COMPLETED = "toolExecutionCompleted",
}

// Event metadata
export interface EventMetadata {
  type: HistoryEventType;
  timestamp: Date;
  messageId?: string;
  message?: ChatMessage;
  error?: string;
}

// Event listener type
export type EventListener = (metadata: EventMetadata) => void;
