/**
 * @plan PLAN-20250901-TODOAI.P20
 * @requirement REQ-005
 */

class ErrorHandler {
  /**
   * @plan PLAN-20250901-TODOAI.P20
   * @requirement REQ-005.1
   * @pseudocode lines 9-18 from analysis/pseudocode/error-handler.md
   */
  handleAIError(error: Error): string {
    // Check if error is related to AI service [pseudocode lines 11-14]
    if (error.message.includes("AI") || error.name === "AIError") {
      // Return user-friendly message for AI errors [pseudocode line 13]
      return "AI service is currently unavailable. Please try again later.";
    }

    // Return generic error message [pseudocode line 17]
    return "An unexpected error occurred with the AI service.";
  }

  /**
   * @plan PLAN-20250901-TODOAI.P20
   * @requirement REQ-005.2
   * @pseudocode lines 24-32 from analysis/pseudocode/error-handler.md
   */
  handleConfigError(error: Error): string {
    // Check if error is related to configuration [pseudocode lines 26-29]
    if (error.message.includes("config") || error.name === "ConfigError") {
      // Return specific guidance for config errors [pseudocode line 28]
      return "Configuration error: Please check your config.json file and ensure it points to a valid API key file.";
    }

    // Return generic error message [pseudocode line 32]
    return "An unexpected configuration error occurred.";
  }

  /**
   * @plan PLAN-20250901-TODOAI.P20
   * @requirement REQ-005.1,REQ-005.2
   * @pseudocode lines 39-43 from analysis/pseudocode/error-handler.md
   */
  displayUserFriendlyError(message: string): void {
    // Display error message to user [pseudocode line 42]
    // This might involve setting state in a React component or sending a response in Express
    console.log("ERROR: " + message);
  }
}

export default ErrorHandler;
