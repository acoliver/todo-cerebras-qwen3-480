# Feature Specification: Web-based Todo App with AI Integration

## Purpose

To create a TypeScript-based web todo application that combines traditional todo list functionality with AI assistance. Users can manually add/remove/edit todo items and also interact with an AI assistant that helps identify goals and tasks through conversation. The application features a retro dot matrix feed paper style UI with a yellow background and lines.

## Architectural Decisions

- **Pattern**: MVC (Model-View-Controller) with React for frontend and Node.js/Express for backend
- **Technology Stack**: 
  - Frontend: React 18.x, TypeScript 5.x
  - Backend: Node.js 20.x, Express 4.x
  - AI Integration: OpenAI SDK with Cerebras base URL
  - Styling: CSS with retro dot matrix paper design
- **Data Flow**: 
  - Frontend communicates with backend through REST APIs
  - Backend handles todo storage in memory and forwards AI requests to Cerebras
  - AI responses are processed to extract todo items
- **Integration Points**: 
  - Configuration file reader
  - Local storage for persistence between sessions
  - Cerebras AI service through OpenAI SDK

## Project Structure

```
src/
  frontend/
    components/
      TodoList.tsx
      TodoItem.tsx
      ChatInterface.tsx
      DotMatrixPaper.tsx
    types.ts
    App.tsx
    index.tsx
  backend/
    controllers/
      todoController.ts
      aiController.ts
    services/
      todoService.ts
      aiService.ts
    middleware/
      configMiddleware.ts
    types.ts
    server.ts
test/
  frontend/
    components/
      TodoList.spec.tsx
      ChatInterface.spec.tsx
  backend/
    controllers/
      todoController.spec.ts
      aiController.spec.ts
    services/
      todoService.spec.ts
      aiService.spec.ts
```

## Technical Environment

- **Type**: Web Service
- **Runtime**: Node.js 20.x (backend), Browser (frontend)
- **Dependencies**:
  - react 18.x
  - react-dom 18.x
  - express 4.x
  - openai (latest)
  - zod (latest for schema validation)
  - @types/react 18.x
  - @types/node 20.x
  - vitest (latest for testing)

## Integration Points (MANDATORY SECTION)

### Existing Code That Will Use This Feature

This is a new standalone application, so there are no existing files that will use this feature directly. However, it will integrate with:
- User's browser for frontend rendering
- Cerebras AI service for chat processing
- File system for configuration reading

### Existing Code To Be Replaced

No existing code to be replaced since this is a new application.

### User Access Points

- Web UI: Access via localhost:6666 in Chrome browser
- Chat Interface: Type messages in chat box to interact with AI
- Manual Todo Controls: Buttons to add/remove items, checkboxes to mark completion

### Migration Requirements

No migration requirements since this is a new application.

## Formal Requirements

[REQ-001] Todo List Management
  [REQ-001.1] User can manually add todo items with text and optional due date
  [REQ-001.2] User can remove todo items
  [REQ-001.3] User can edit existing todo items
  [REQ-001.4] User can mark todo items as completed
  [REQ-001.5] Todo list persists between browser sessions using localStorage

[REQ-002] AI Chat Interface
  [REQ-002.1] User can interact with AI through a conversational chat interface
  [REQ-002.2] AI processes user messages and identifies potential todo items
  [REQ-002.3] AI remembers conversation context
  [REQ-002.4] User can start a new conversation to reset context
  [REQ-002.5] Loading indicators appear while waiting for AI response

[REQ-003] UI/UX Design
  [REQ-003.1] Todo list displayed on retro "dot matrix feed paper" design
  [REQ-003.2] Paper background is yellow with visible lines
  [REQ-003.3] UI is responsive and works on different screen sizes
  [REQ-003.4] Supports reordering todo items through drag-and-drop

[REQ-004] Backend Configuration
  [REQ-004.1] Backend reads API key from external file specified in config
  [REQ-004.2] Backend serves static frontend files and provides API endpoints

[REQ-005] Error Handling
  [REQ-005.1] Appropriate error messages displayed when AI service is unavailable
  [REQ-005.2] Guidance provided when API key problems occur

## Data Schemas

```typescript
// Todo item schema
const TodoItemSchema = z.object({
  id: z.string().uuid(),
  text: z.string().min(1),
  completed: z.boolean(),
  dueDate: z.string().optional(), // ISO date string
  createdAt: z.date(),
  updatedAt: z.date()
});

// Chat message schema
const ChatMessageSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(['user', 'assistant']),
  content: z.string(),
  timestamp: z.date()
});

// Configuration schema
const ConfigSchema = z.object({
  API_KEY_FILE: z.string(), // Path to file containing API key
  PORT: z.number().default(6666)
});
```

## Example Data

```json
{
  "todoItem": {
    "id": "uuid-123",
    "text": "Complete project plan",
    "completed": false,
    "dueDate": "2025-09-15T14:00:00Z"
  },
  "chatMessage": {
    "id": "uuid-456",
    "role": "user",
    "content": "I need to plan my project for next week",
    "timestamp": "2025-09-01T10:00:00Z"
  },
  "config": {
    "API_KEY_FILE": "~/.mykeyfile",
    "PORT": 6666
  }
}
```

## Constraints

- All external dependencies must be properly abstracted
- UI must work on Chrome browser
- Backend should proxy all AI requests through a single service
- Todo items should be stored in-memory with localStorage backup

## Performance Requirements

- AI response time: < 2 seconds
- Todo operations: < 100ms
- Page load time: < 1 second