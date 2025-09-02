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
