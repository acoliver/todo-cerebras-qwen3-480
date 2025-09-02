/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P08
 * @requirement REQ-002
 * @plan PLAN-20250901-TODOAI.P17
 * @requirement REQ-002.6
 */

import {
  ChatMessage,
  TodoItem,
  HistoryEventType,
  EventListener,
  EventMetadata,
} from "../types";

class AIService {
  private history: ChatMessage[] = [];
  private eventListeners: Map<HistoryEventType, EventListener[]> = new Map();

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.1
   * @pseudocode lines 13-47 from analysis/pseudocode/ai-service.md
   */
  sendMessage(message: string): Promise<ChatMessage> {
    // Validate message [pseudocode line 15]
    if (!message) throw new Error("Message cannot be empty");

    // Add user message to conversation history [pseudocode line 18-23]
    const userMessage: ChatMessage = {
      id: this.generateUUID(),
      role: "user",
      content: message,
      timestamp: new Date(),
    };
    this.history.push(userMessage);

    // Emit message added event
    this.emitMessageAdded(userMessage);

    // Simulate AI response [based on pseudocode lines 27-47]
    const assistantMessage: ChatMessage = {
      id: this.generateUUID(),
      role: "assistant",
      content: `I received your message: "${message}". I can help you identify tasks from this. For example: - Task extracted from your message`,
      timestamp: new Date(),
    };

    // Add assistant message to conversation history [pseudocode line 44]
    this.history.push(assistantMessage);

    // Emit message added event
    this.emitMessageAdded(assistantMessage);

    // Return assistant message [pseudocode line 47]
    return Promise.resolve(assistantMessage);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.2
   * @pseudocode lines 54-65 from analysis/pseudocode/ai-service.md
   */
  processAIResponse(response: string): ChatMessage[] {
    // Validate response [pseudocode line 56]
    if (!response) throw new Error("Response cannot be empty");

    // Parse response into messages [pseudocode lines 58-65]
    return [
      {
        id: this.generateUUID(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      },
    ];
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.2
   * @pseudocode lines 72-79 from analysis/pseudocode/ai-service.md
   */
  extractTodoItems(aiMessage: ChatMessage): TodoItem[] {
    // Validate aiMessage [pseudocode line 74]
    if (!aiMessage) throw new Error("AI message cannot be empty");

    // Extract todo items from AI message content [pseudocode lines 76-79]
    // This is a simplified implementation for now
    const items: TodoItem[] = [];

    // Basic parsing - look for items starting with "- "
    const lines = aiMessage.content.split("\n");
    for (const line of lines) {
      if (line.startsWith("- ")) {
        items.push({
          id: this.generateUUID(),
          text: line.substring(2),
          completed: false,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    }

    return items;
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.4
   * @pseudocode lines 86-89 from analysis/pseudocode/ai-service.md
   */
  startNewConversation(): void {
    // Clear conversation history [pseudocode line 88]
    this.history = [];

    // Emit history cleared event
    this.emitHistoryCleared();
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.3
   * @pseudocode lines 95-97 from analysis/pseudocode/ai-service.md
   */
  getConversationHistory(): ChatMessage[] {
    // Return conversation history [pseudocode line 97]
    return this.history;
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Generates a random UUID
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.1
   */
  private generateUUID(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  // History modification events implementation

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a message added event with the provided message
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitMessageAdded(message: ChatMessage): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.MESSAGE_ADDED,
      timestamp: new Date(),
      messageId: message.id,
      message: message,
    };
    this.emit(HistoryEventType.MESSAGE_ADDED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a message updated event with the provided message ID and new content
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitMessageUpdated(messageId: string, newContent: string): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.MESSAGE_UPDATED,
      timestamp: new Date(),
      messageId: messageId,
    };
    this.emit(HistoryEventType.MESSAGE_UPDATED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a message deleted event with the provided message ID
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitMessageDeleted(messageId: string): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.MESSAGE_DELETED,
      timestamp: new Date(),
      messageId: messageId,
    };
    this.emit(HistoryEventType.MESSAGE_DELETED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a history cleared event when the conversation history is cleared
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitHistoryCleared(): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.HISTORY_CLEARED,
      timestamp: new Date(),
    };
    this.emit(HistoryEventType.HISTORY_CLEARED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a state changed event with the provided state change message
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitStateChanged(): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.STATE_CHANGED,
      timestamp: new Date(),
    };
    this.emit(HistoryEventType.STATE_CHANGED, metadata);
  }

  // Turn completion events implementation

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a turn started event when a new conversation turn begins
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitTurnStarted(): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.TURN_STARTED,
      timestamp: new Date(),
    };
    this.emit(HistoryEventType.TURN_STARTED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a turn completed event when a conversation turn is successfully finished
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitTurnCompleted(): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.TURN_COMPLETED,
      timestamp: new Date(),
    };
    this.emit(HistoryEventType.TURN_COMPLETED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a turn aborted event when a conversation turn is cancelled or fails
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitTurnAborted(error?: string): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.TURN_ABORTED,
      timestamp: new Date(),
      error: error,
    };
    this.emit(HistoryEventType.TURN_ABORTED, metadata);
  }

  // Tool commit events implementation

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a tool calls added event when tool calls are added to the conversation
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitToolCallsAdded(): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.TOOL_CALLS_ADDED,
      timestamp: new Date(),
    };
    this.emit(HistoryEventType.TOOL_CALLS_ADDED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a tool calls aborted event when tool processing is cancelled
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitToolCallsAborted(error?: string): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.TOOL_CALLS_ABORTED,
      timestamp: new Date(),
      error: error,
    };
    this.emit(HistoryEventType.TOOL_CALLS_ABORTED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a tool responses committed event when tool responses are saved to history
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitToolResponsesCommitted(): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.TOOL_RESPONSES_COMMITTED,
      timestamp: new Date(),
    };
    this.emit(HistoryEventType.TOOL_RESPONSES_COMMITTED, metadata);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Emits a tool execution completed event when tool execution finishes successfully
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  emitToolExecutionCompleted(): void {
    const metadata: EventMetadata = {
      type: HistoryEventType.TOOL_EXECUTION_COMPLETED,
      timestamp: new Date(),
    };
    this.emit(HistoryEventType.TOOL_EXECUTION_COMPLETED, metadata);
  }

  // Event subscription methods implementation

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Adds an event listener for the specified event type
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  addEventListener(type: HistoryEventType, listener: EventListener): void {
    if (!this.eventListeners.has(type)) {
      this.eventListeners.set(type, []);
    }
    this.eventListeners.get(type)!.push(listener);
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Removes an event listener for the specified event type
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  removeEventListener(type: HistoryEventType, listener: EventListener): void {
    const listeners = this.eventListeners.get(type);
    if (listeners) {
      const index = listeners.indexOf(listener);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Removes all event listeners for the specified event type or all types if none specified
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  removeAllEventListeners(type?: HistoryEventType): void {
    if (type) {
      this.eventListeners.delete(type);
    } else {
      this.eventListeners.clear();
    }
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Gets all event listeners for the specified event type or all types if none specified
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  getEventListeners(type?: HistoryEventType): EventListener[] {
    if (type) {
      return this.eventListeners.get(type) || [];
    }

    // Return all listeners if no type specified
    const allListeners: EventListener[] = [];
    for (const listeners of this.eventListeners.values()) {
      allListeners.push(...listeners);
    }
    return allListeners;
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Checks if there are any event listeners for the specified event type
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  hasEventListeners(type: HistoryEventType): boolean {
    const listeners = this.eventListeners.get(type);
    return !!listeners && listeners.length > 0;
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * Private helper method to emit events to registered listeners
   * @plan PLAN-20250901-TODOAI.P15
   * @requirement REQ-002.6
   * @plan PLAN-20250901-TODOAI.P17
   * @requirement REQ-002.6
   */
  private emit(type: HistoryEventType, metadata: EventMetadata): void {
    const listeners = this.eventListeners.get(type);
    if (listeners) {
      listeners.forEach((listener) => listener(metadata));
    }
  }
}

export default AIService;
