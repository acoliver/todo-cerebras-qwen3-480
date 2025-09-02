/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
 * @plan PLAN-20250901-TODOAI.P08
 * @requirement REQ-002
 */

import { Request, Response } from "express";
import AIService from "../services/aiService";
import { ChatMessage } from "../types";

class AIController {
  private aiService: AIService;

  constructor() {
    this.aiService = new AIService();
  }

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.1
   * @pseudocode lines 11-27 from analysis/pseudocode/ui-components.md
   */
  handleSendMessage = async (req: Request, res: Response): Promise<void> => {
    try {
      // Validate request body contains message [based on pseudocode]
      if (!req.body || !req.body.message) {
        res.status(400).json({ error: "Message is required" });
        return;
      }

      // Send message through service and get response [based on pseudocode lines 13-15]
      const response: ChatMessage = await this.aiService.sendMessage(
        req.body.message,
      );

      // Return response [based on pseudocode lines 17-19]
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.4
   * @pseudocode lines 42-47 from analysis/pseudocode/ui-components.md
   */
  handleNewConversation = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      // Start new conversation through service [based on pseudocode]
      this.aiService.startNewConversation();

      // Return success response [based on pseudocode]
      res.status(200).json({ message: "New conversation started" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-001
   * @plan PLAN-20250901-TODOAI.P08
   * @requirement REQ-002.3
   * @pseudocode lines 28-31 from analysis/pseudocode/ui-components.md
   */
  handleGetHistory = async (req: Request, res: Response): Promise<void> => {
    try {
      // Get conversation history from service [based on pseudocode lines 28-30]
      const history = this.aiService.getConversationHistory();

      // Return history [based on pseudocode line 31]
      res.status(200).json(history);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}

export default AIController;
