/**
 * @plan PLAN-20250901-TODOAI.P02
 * @requirement REQ-003
 */

# UI Components Pseudocode

## TodoList Component

1: // Import dependencies
2: import React, { useState, useEffect } from 'react'
3: import { TodoItem } from '../types'
4: import TodoItemComponent from './TodoItem'
5: 
6: /**
7:  * @plan PLAN-20250901-TODOAI.P02
8:  * @requirement REQ-001.1,REQ-003.1
9:  */
10: const TodoList = () => {
11:   // State for todo items
12:   const [todos, setTodos] = useState<TodoItem[]>([])
13:   
14:   // State for showing completed items
15:   const [showCompleted, setShowCompleted] = useState<boolean>(false)
16:   
17:   // Load todos on component mount
18:   useEffect(() => {
19:     loadTodos()
20:   }, [])
21:   
22:   /**
23:    * @plan PLAN-20250901-TODOAI.P02
24:    * @requirement REQ-001.1
25:    */
26:   const handleAddTodo = async (text: string, dueDate?: string) => {
27:     // Validate input
28:     if (!text) return
29:     
30:     // Call backend API to add todo
31:     const response = await fetch('/api/todos', {
32:       method: 'POST',
33:       headers: { 'Content-Type': 'application/json' },
34:       body: JSON.stringify({ text, dueDate })
35:     })
36:     
37:     // Get new todo from response
38:     const newTodo = await response.json()
39:     
40:     // Update state with new todo
41:     setTodos([...todos, newTodo])
42:   }
43:   
44:   /**
45:    * @plan PLAN-20250901-TODOAI.P02
46:    * @requirement REQ-001.2
47:    */
48:   const handleRemoveTodo = async (id: string) => {
49:     // Validate ID
50:     if (!id) return
51:     
52:     // Call backend API to remove todo
53:     await fetch(`/api/todos/${id}`, { method: 'DELETE' })
54:     
55:     // Update state by filtering out removed todo
56:     setTodos(todos.filter(todo => todo.id !== id))
57:   }
58:   
59:   /**
60:    * @plan PLAN-20250901-TODOAI.P02
61:    * @requirement REQ-001.4
62:    */
63:   const handleToggleTodo = async (id: string) => {
64:     // Validate ID
65:     if (!id) return
66:     
67:     // Call backend API to toggle todo
68:     const response = await fetch(`/api/todos/${id}`, {
69:       method: 'PUT',
70:       headers: { 'Content-Type': 'application/json' },
71:       body: JSON.stringify({ completed: true }) // Simplified for pseudocode
72:     })
73:     
74:     // Get updated todo from response
75:     const updatedTodo = await response.json()
76:     
77:     // Update state with toggled todo
78:     setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo))
79:   }
80:   
81:   /**
82:    * @plan PLAN-20250901-TODOAI.P02
83:    * @requirement REQ-003.4
84:    */
85:   const handleReorderTodos = async (ids: string[]) => {
86:     // Call backend API to reorder todos
87:     await fetch('/api/todos/reorder', {
88:       method: 'PUT',
89:       headers: { 'Content-Type': 'application/json' },
90:       body: JSON.stringify({ ids })
91:     })
92:     
93:     // Update UI order
94:     setTodos(ids.map(id => todos.find(todo => todo.id === id)))
95:   }
96:   
97:   // Render todo list with TodoItem components
98:   return (
99:     <div className="todo-list">
100:       {todos.map(todo => <TodoItemComponent key={todo.id} todo={todo} onRemove={handleRemoveTodo} onToggle={handleToggleTodo} />)}
101:     </div>
102:   )
103: }