# Todo AI App

A TypeScript-based web todo application that combines traditional todo list functionality with AI assistance. Users can manually add/remove/edit todo items and also interact with an AI assistant that helps identify goals and tasks through conversation. The application features a retro dot matrix feed paper style UI with a yellow background and lines.

## Features

1. Todo List Management
   - Manually add todo items with text and optional due date
   - Remove todo items
   - Edit existing todo items
   - Mark todo items as completed
   - Todo list persists between browser sessions using localStorage

2. AI Chat Interface
   - Interact with AI through a conversational chat interface
   - AI processes user messages and identifies potential todo items
   - AI remembers conversation context
   - Start a new conversation to reset context
   - Loading indicators appear while waiting for AI response

3. Retro UI Design
   - Todo list displayed on retro "dot matrix feed paper" design
   - Paper background is yellow with visible lines
   - Responsive UI that works on different screen sizes
   - Supports reordering todo items through drag-and-drop

## Technical Stack

- **Frontend**: React 18.x, TypeScript 5.x
- **Backend**: Node.js 20.x, Express 4.x
- **AI Integration**: OpenAI SDK with Cerebras base URL
- **Testing**: Vitest
- **Build Tools**: TypeScript compiler, concurrently for running frontend and backend

## Available Scripts

### Build Scripts
- `npm run build` - Build both backend and frontend
- `npm run build:backend` - Build only the backend TypeScript code
- `npm run build:frontend` - Build only the frontend (placeholder)

### Development Scripts
- `npm run dev` - Run the backend in development mode with nodemon
- `npm run dev:frontend` - Run the frontend development server (placeholder)
- `npm run dev:full` - Run both backend and frontend development servers concurrently

### Testing Scripts
- `npm run test` - Run all tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run test:e2e` - Run end-to-end tests

### Code Quality Scripts
- `npm run lint` - Check for linting issues
- `npm run lint:fix` - Fix linting issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting with Prettier

### Maintenance Scripts
- `npm run clean` - Remove the dist folder
- `npm run clean:full` - Remove dist folder and Vite/Node cache directories

## Available Scripts

### Build Scripts
- `npm run build` - Build both backend and frontend
- `npm run build:backend` - Build only the backend TypeScript code
- `npm run build:frontend` - Build only the frontend (placeholder)

### Development Scripts
- `npm run dev` - Run the backend in development mode with nodemon
- `npm run dev:frontend` - Run the frontend development server (placeholder)
- `npm run dev:full` - Run both backend and frontend development servers concurrently

### Testing Scripts
- `npm run test` - Run all tests once
- `npm run test:watch` - Run tests in watch mode
- `npm run test:e2e` - Run end-to-end tests

### Code Quality Scripts
- `npm run lint` - Check for linting issues
- `npm run lint:fix` - Fix linting issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting with Prettier

### Maintenance Scripts
- `npm run clean` - Remove the dist folder
- `npm run clean:full` - Remove dist folder and Vite/Node cache directories