/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
 * @plan PLAN-20250901-TODOAI.P14
 * @requirement REQ-002
 */

import React, { useState, useEffect } from "react";
import { ChatMessage } from "../types";

interface ChatInterfaceProps {
  messages?: ChatMessage[];
  onSendMessage?: (message: string) => void;
  onStartNewConversation?: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages = [],
  onSendMessage,
  onStartNewConversation,
}) => {
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(messages);

  useEffect(() => {
    fetchChatHistory();
  }, []);

  const fetchChatHistory = async () => {
    try {
      const response = await fetch("/api/chat/history");
      const history = await response.json();
      setChatMessages(history);
    } catch (error) {
      console.error("Failed to fetch chat history:", error);
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-002.1
   * @pseudocode lines 6-10 from analysis/pseudocode/ai-service.md
   */
  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/chat/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: inputText }),
      });

      const newMessage = await response.json();
      setChatMessages([...chatMessages, newMessage]);
      setInputText("");
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-002.4
   * @pseudocode lines 11-15 from analysis/pseudocode/ai-service.md
   */
  const handleStartNewConversation = () => {
    if (onStartNewConversation) {
      onStartNewConversation();
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-003.1
   * @pseudocode lines 63-67 from analysis/pseudocode/ui-components.md
   */
  return (
    <div className="chat-interface">
      <div className="chat-history">
        {chatMessages.map((message) => (
          <div key={message.id} className={`message ${message.role}`}>
            {message.content}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask AI to help with your todos..."
          disabled={isLoading}
        />
        <button onClick={handleSendMessage} disabled={isLoading}>
          {isLoading ? "Sending..." : "Send"}
        </button>
        <button onClick={handleStartNewConversation}>New Conversation</button>
      </div>
    </div>
  );
};

export default ChatInterface;
