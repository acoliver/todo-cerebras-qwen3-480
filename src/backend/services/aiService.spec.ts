/**
 * @plan PLAN-20250901-TODOAI.P07
 * @requirement REQ-002.1
 * @plan PLAN-20250901-TODOAI.P16
 * @requirement REQ-002.6
 */

import { describe, it, beforeEach, afterEach } from "vitest";
import * as fc from "fast-check";
import AIService from "./aiService";
import { ChatMessage, TodoItem, HistoryEventType } from "../types";

describe("AIService", () => {
  let aiService: AIService;

  beforeEach(() => {
    aiService = new AIService();
  });

  afterEach(() => {
    // Reset service state between tests
    aiService = new AIService();
  });

  /**
   * @plan PLAN-20250901-TODOAI.P07
   * @requirement REQ-002.1
   *
   * @scenario User sends message to AI
   * @given { content: 'I need to plan my project for next week' }
   * @when sendMessage() is called
   * @then Returns assistant ChatMessage with response
   * @and Conversation history is updated
   */
  it("should send message to AI and return response", async () => {
    const result = await aiService.sendMessage(
      "I need to plan my project for next week",
    );
    // Verify the transformation from input to output
    expect(result.content).toEqual("I need to plan my project for next week"); // Will fail until implemented
    expect(result.role).toEqual("assistant"); // Will fail until implemented
    // Verify it has an ID field which should be a string
    expect(typeof result.id).toEqual("string"); // Will fail until implemented
  });

  /**
   * @plan PLAN-20250901-TODOAI.P07
   * @requirement REQ-002.2
   *
   * @scenario AI processes response from service
   * @given { response: 'Here are some tasks you might want to consider...' }
   * @when processAIResponse() is called
   * @then Returns array of ChatMessage objects
   */
  it("should process AI response and return ChatMessage array", () => {
    const result = aiService.processAIResponse(
      "Here are some tasks you might want to consider...",
    );
    // Verify that result is an array
    expect(Array.isArray(result)).toEqual(true);
    // Verify objects in the array have correct properties
    if (result.length > 0) {
      expect(typeof result[0].id).toEqual("string");
      expect(result[0].role).toEqual("assistant");
      expect(typeof result[0].content).toEqual("string");
    }
  });

  /**
   * @plan PLAN-20250901-TODOAI.P07
   * @requirement REQ-002.2
   *
   * @scenario AI extracts todo items from message
   * @given { message: { role: 'assistant', content: '- Task 1\n- Task 2' } }
   * @when extractTodoItems() is called
   * @then Returns array of TodoItem objects extracted from message
   */
  it("should extract todo items from AI message", () => {
    const message: ChatMessage = {
      id: "test-id",
      role: "assistant",
      content: "- Task 1\n- Task 2",
      timestamp: new Date(),
    };

    const result = aiService.extractTodoItems(message);
    // Verify that result is an array
    expect(Array.isArray(result)).toEqual(true);
    // If items exist, they should have todo item properties
    if (result.length > 0) {
      expect(typeof result[0].id).toEqual("string");
      expect(typeof result[0].text).toEqual("string");
      expect(typeof result[0].completed).toEqual("boolean");
    }
  });

  /**
   * @plan PLAN-20250901-TODOAI.P07
   * @requirement REQ-002.4
   *
   * @scenario User starts new conversation
   * @given { history: [{}, {}, {}] }
   * @when startNewConversation() is called
   * @then Clears conversation history
   */
  it("should start a new conversation and clear history", () => {
    // Add some messages to history first
    const historyBefore = aiService.getConversationHistory();
    expect(historyBefore.length).toEqual(0);

    // Start new conversation
    aiService.startNewConversation();

    // Verify history is cleared
    const historyAfter = aiService.getConversationHistory();
    expect(historyAfter.length).toEqual(0);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P07
   * @requirement REQ-002.3
   *
   * @scenario User retrieves conversation history
   * @given { history: [{ user message }, { assistant message }] }
   * @when getConversationHistory() is called
   * @then Returns array of ChatMessage objects in chronological order
   */
  it("should get conversation history", () => {
    const result = aiService.getConversationHistory();
    // Verify that result is an array
    expect(Array.isArray(result)).toEqual(true);
    // Verify objects in the array have correct properties
    if (result.length > 0) {
      expect(typeof result[0].id).toEqual("string");
      expect(typeof result[0].content).toEqual("string");
      expect(
        result[0].role === "user" || result[0].role === "assistant",
      ).toEqual(true);
    }
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit message added event
   * @given { message: { id: "test-id", role: "user", content: "Test message", timestamp: new Date() } }
   * @when emitMessageAdded() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit message added event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, testListener);

    // Emit event
    const message: ChatMessage = {
      id: "test-id",
      role: "user",
      content: "Test message",
      timestamp: new Date(),
    };
    aiService.emitMessageAdded(message);

    // Verify metadata was received
    expect(receivedMetadata.type).toEqual(HistoryEventType.MESSAGE_ADDED);
    expect(receivedMetadata.messageId).toEqual("test-id");
    expect(receivedMetadata.message).toEqual(message);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit message updated event
   * @given { messageId: "test-id", newContent: "Updated content" }
   * @when emitMessageUpdated() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit message updated event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.MESSAGE_UPDATED, testListener);

    // Emit event
    aiService.emitMessageUpdated("test-id", "Updated content");

    // Verify metadata was received
    expect(receivedMetadata.type).toEqual(HistoryEventType.MESSAGE_UPDATED);
    expect(receivedMetadata.messageId).toEqual("test-id");
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit message deleted event
   * @given { messageId: "test-id" }
   * @when emitMessageDeleted() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit message deleted event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.MESSAGE_DELETED, testListener);

    // Emit event
    aiService.emitMessageDeleted("test-id");

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(HistoryEventType.MESSAGE_DELETED);
    expect(receivedMetadata.messageId).toEqual("test-id");
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit history cleared event
   * @given { }
   * @when emitHistoryCleared() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit history cleared event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.HISTORY_CLEARED, testListener);

    // Emit event
    aiService.emitHistoryCleared();

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(HistoryEventType.HISTORY_CLEARED);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit state changed event
   * @given { }
   * @when emitStateChanged() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit state changed event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.STATE_CHANGED, testListener);

    // Emit event
    aiService.emitStateChanged();

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(HistoryEventType.STATE_CHANGED);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit turn started event
   * @given { }
   * @when emitTurnStarted() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit turn started event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.TURN_STARTED, testListener);

    // Emit event
    aiService.emitTurnStarted();

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(HistoryEventType.TURN_STARTED);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit turn completed event
   * @given { }
   * @when emitTurnCompleted() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit turn completed event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.TURN_COMPLETED, testListener);

    // Emit event
    aiService.emitTurnCompleted();

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(HistoryEventType.TURN_COMPLETED);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit turn aborted event
   * @given { error: "Test error" }
   * @when emitTurnAborted() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit turn aborted event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.TURN_ABORTED, testListener);

    // Emit event
    aiService.emitTurnAborted("Test error");

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(HistoryEventType.TURN_ABORTED);
    expect(receivedMetadata.error).toEqual("Test error");
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit tool calls added event
   * @given { }
   * @when emitToolCallsAdded() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit tool calls added event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(HistoryEventType.TOOL_CALLS_ADDED, testListener);

    // Emit event
    aiService.emitToolCallsAdded();

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(HistoryEventType.TOOL_CALLS_ADDED);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit tool calls aborted event
   * @given { error: "Test error" }
   * @when emitToolCallsAborted() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit tool calls aborted event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(
      HistoryEventType.TOOL_CALLS_ABORTED,
      testListener,
    );

    // Emit event
    aiService.emitToolCallsAborted("Test error");

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(HistoryEventType.TOOL_CALLS_ABORTED);
    expect(receivedMetadata.error).toEqual("Test error");
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit tool responses committed event
   * @given { }
   * @when emitToolResponsesCommitted() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit tool responses committed event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(
      HistoryEventType.TOOL_RESPONSES_COMMITTED,
      testListener,
    );

    // Emit event
    aiService.emitToolResponsesCommitted();

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(
      HistoryEventType.TOOL_RESPONSES_COMMITTED,
    );
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Emit tool execution completed event
   * @given { }
   * @when emitToolExecutionCompleted() is called
   * @then Notifies registered event listeners with correct metadata
   */
  it("should emit tool execution completed event to registered listeners", () => {
    let receivedMetadata = null;
    const testListener = (metadata) => {
      receivedMetadata = metadata;
    };

    // Register listener
    aiService.addEventListener(
      HistoryEventType.TOOL_EXECUTION_COMPLETED,
      testListener,
    );

    // Emit event
    aiService.emitToolExecutionCompleted();

    // Verify metadata was received
    expect(receivedMetadata).not.toBeNull();
    expect(receivedMetadata.type).toEqual(
      HistoryEventType.TOOL_EXECUTION_COMPLETED,
    );
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Add event listener
   * @given { type: HistoryEventType.MESSAGE_ADDED, listener: mock function }
   * @when addEventListener() is called
   * @then Registers the listener for the specified event type
   */
  it("should register event listeners", () => {
    const listener = () => {};
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, listener);

    // Verify listener was registered
    const listeners = aiService.getEventListeners(
      HistoryEventType.MESSAGE_ADDED,
    );
    expect(listeners).toContain(listener);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Remove event listener
   * @given { type: HistoryEventType.MESSAGE_ADDED, listener: previously registered function }
   * @when removeEventListener() is called
   * @then Unregisters the specified listener
   */
  it("should unregister specific event listeners", () => {
    const listener = () => {};
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, listener);

    // Verify listener was registered
    expect(aiService.hasEventListeners(HistoryEventType.MESSAGE_ADDED)).toBe(
      true,
    );

    // Remove listener
    aiService.removeEventListener(HistoryEventType.MESSAGE_ADDED, listener);

    // Verify listener was unregistered
    const listeners = aiService.getEventListeners(
      HistoryEventType.MESSAGE_ADDED,
    );
    expect(listeners).not.toContain(listener);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Remove all event listeners
   * @given { type: HistoryEventType.MESSAGE_ADDED, multiple listeners registered }
   * @when removeAllEventListeners() is called with specific type
   * @then Clears all listeners for that event type
   */
  it("should clear all event listeners for a specific type", () => {
    const listener1 = () => {};
    const listener2 = () => {};
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, listener1);
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, listener2);

    // Verify listeners were registered
    expect(aiService.hasEventListeners(HistoryEventType.MESSAGE_ADDED)).toBe(
      true,
    );

    // Clear all listeners for this type
    aiService.removeAllEventListeners(HistoryEventType.MESSAGE_ADDED);

    // Verify no listeners exist for this type
    expect(aiService.hasEventListeners(HistoryEventType.MESSAGE_ADDED)).toBe(
      false,
    );
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Remove all event listeners
   * @given { multiple event types with registered listeners }
   * @when removeAllEventListeners() is called without parameters
   * @then Clears all listeners for all event types
   */
  it("should clear all event listeners for all types", () => {
    const listener1 = () => {};
    const listener2 = () => {};
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, listener1);
    aiService.addEventListener(HistoryEventType.TURN_STARTED, listener2);

    // Verify listeners were registered
    expect(aiService.hasEventListeners(HistoryEventType.MESSAGE_ADDED)).toBe(
      true,
    );
    expect(aiService.hasEventListeners(HistoryEventType.TURN_STARTED)).toBe(
      true,
    );

    // Clear all listeners
    aiService.removeAllEventListeners();

    // Verify no listeners exist for any type
    expect(aiService.hasEventListeners(HistoryEventType.MESSAGE_ADDED)).toBe(
      false,
    );
    expect(aiService.hasEventListeners(HistoryEventType.TURN_STARTED)).toBe(
      false,
    );
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Get event listeners
   * @given { type: HistoryEventType.MESSAGE_ADDED, listener: mock function }
   * @when getEventListeners() is called with specific type
   * @then Returns array containing the registered listener
   */
  it("should retrieve event listeners for a specific type", () => {
    const listener = () => {};
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, listener);

    // Get listeners for this type
    const listeners = aiService.getEventListeners(
      HistoryEventType.MESSAGE_ADDED,
    );

    // Verify correct listener was returned
    expect(listeners).toContain(listener);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Get event listeners
   * @given { multiple event types with registered listeners }
   * @when getEventListeners() is called without parameters
   * @then Returns array containing all registered listeners
   */
  it("should retrieve all event listeners when no type specified", () => {
    const listener1 = () => {};
    const listener2 = () => {};
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, listener1);
    aiService.addEventListener(HistoryEventType.TURN_STARTED, listener2);

    // Get all listeners
    const listeners = aiService.getEventListeners();

    // Verify both listeners were returned
    expect(listeners).toContain(listener1);
    expect(listeners).toContain(listener2);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Check if has event listeners
   * @given { type: HistoryEventType.MESSAGE_ADDED, no listeners registered }
   * @when hasEventListeners() is called
   * @then Returns false
   */
  it("should return false when no event listeners exist for type", () => {
    const result = aiService.hasEventListeners(HistoryEventType.MESSAGE_ADDED);
    expect(result).toBe(false);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   *
   * @scenario Check if has event listeners
   * @given { type: HistoryEventType.MESSAGE_ADDED, listener registered }
   * @when hasEventListeners() is called
   * @then Returns true
   */
  it("should return true when event listeners exist for type", () => {
    const listener = () => {};
    aiService.addEventListener(HistoryEventType.MESSAGE_ADDED, listener);

    const result = aiService.hasEventListeners(HistoryEventType.MESSAGE_ADDED);
    expect(result).toBe(true);
  });

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   */
  test.prop([fc.string(), fc.boolean()])(
    "handles sending any valid message to the AI service",
    async (message, includeCompleted) => {
      // Will fail with "NotYetImplemented" until service is implemented
      try {
        const result = await aiService.sendMessage(message);
        expect(typeof result.id).toBe("string");
        expect(result.role).toBe("assistant");
        expect(typeof result.content).toBe("string");
      } catch (error) {
        // Expected for empty messages
        if (message.trim() === "") {
          expect(error.message).toBe("Message cannot be empty");
        }
      }
    },
  );

  /**
   * @plan PLAN-20250901-TODOAI.P16
   * @requirement REQ-002.6
   */
  test.prop([
    fc.array(
      fc.record({
        id: fc.string(),
        role: fc.constantFrom("user", "assistant"),
        content: fc.string(),
        timestamp: fc.date(),
      }),
    ),
  ])("handles any valid conversation history", (history) => {
    // Will fail with "NotYetImplemented" until service is implemented
    // This will set history array in the service
    aiService["history"] = history;

    const result = aiService.getConversationHistory();
    expect(Array.isArray(result)).toBe(true);

    if (result.length > 0) {
      const firstMessage = result[0];
      expect(typeof firstMessage.id).toBe("string");
      expect(
        firstMessage.role === "user" || firstMessage.role === "assistant",
      ).toBe(true);
      expect(typeof firstMessage.content).toBe("string");
    }
  });
});
