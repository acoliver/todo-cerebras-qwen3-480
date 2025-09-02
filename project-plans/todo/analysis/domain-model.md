/**
 * @plan PLAN-20250901-TODOAI.P01
 * @requirement REQ-001
 * @requirement REQ-002
 * @requirement REQ-003
 * @requirement REQ-004
 * @requirement REQ-005
 */

# Domain Model: Todo App with AI Integration

## Todo Entity

Represents a single task in the todo list.

### Properties:
- id: string - Unique identifier for the todo item
- text: string - Description of the task
- completed: boolean - Status of completion
- dueDate: string (optional) - Due date in ISO format
- createdAt: Date - Creation timestamp
- updatedAt: Date - Last update timestamp

### Business Rules:
- [REQ-001.1] Todo items must have non-empty text
- [REQ-001.2] Todo items can be removed by ID
- [REQ-001.3] Todo items can be edited for text and dueDate
- [REQ-001.4] Todo items can be toggled between completed/incomplete
- [REQ-001.5] Todo list should persist between sessions using localStorage

## Chat Entity

Represents a message in the conversation history with the AI.

### Properties:
- id: string - Unique identifier for the chat message
- role: "user" | "assistant" - Who sent the message
- content: string - Text content of the message
- timestamp: Date - When the message was sent

### Business Rules:
- [REQ-002.1] Users can send messages to the AI through a chat interface
- [REQ-002.2] AI can process messages and identify potential todo items
- [REQ-002.3] Chat history should be maintained for context
- [REQ-002.4] Users can start a new conversation to reset context
- [REQ-002.5] Loading indicators should appear when waiting for AI response

## Configuration Entity

Represents the application configuration loaded from a file.

### Properties:
- API_KEY_FILE: string - Path to file containing the API key
- PORT: number - Port on which the backend server runs

### Business Rules:
- [REQ-004.1] Backend should read API key from external file
- [REQ-004.2] Backend serves static frontend files and API endpoints

## Error Entity

Represents error states that can occur in the application.

### Properties:
- type: "AI_ERROR" | "CONFIG_ERROR" | string - Error category
- message: string - User-friendly error message
- details: string - Technical details for debugging
- timestamp: Date - When the error occurred

### Business Rules:
- [REQ-005.1] Appropriate error messages should be displayed when AI service is unavailable
- [REQ-005.2] Guidance should be provided when API key problems occur

## Relationships

1. TodoList (collection) contains TodoItem (1..*)
2. Conversation (collection) contains ChatMessage (1..*)
3. Application uses Config (1)
4. All components can generate Error (0..*)

## UI Components

### TodoList Component
- Displays a list of TodoItem components
- Provides controls for adding, removing, editing todos
- [REQ-003.1] Uses retro "dot matrix feed paper" design
- [REQ-003.2] Has yellow background with visible lines
- [REQ-003.4] Supports drag-and-drop reordering

### TodoItem Component
- Displays a single todo item
- Shows text, completed status, and due date
- Provides edit/remove controls

### ChatInterface Component
- Displays conversation history
- Provides input for user messages
- [REQ-002.5] Shows loading indicators

### DotMatrixPaper Component
- Provides retro styling wrapper
- [REQ-003.2] Yellow background with visible lines

### ErrorDisplay Component
- Shows user-friendly error messages
- Provides guidance for resolving errors

## Technical Constraints

1. [REQ-003.3] UI should be responsive for different screen sizes
2. All data should be stored in-memory with localStorage backup
3. Backend should proxy all AI requests through a single service
4. UI must work in Chrome browser
5. AI response time should be < 2 seconds
6. Todo operations should be < 100ms
7. Page load time should be < 1 second