# 📝 To-Do List App (JavaScript Best Practices)

## Project Overview
This is a simple To-Do List application built using HTML, CSS, and JavaScript.  
It allows users to add, complete, delete, and filter tasks while persisting data using localStorage.

The project focuses on applying JavaScript best practices, including clean code structure, state management, and data persistence.

---

## Features
- Add new tasks
- mark tasks as completed
- Delete tasks
- Filter tasks (All / Active / Completed)
- Live task statistics (Total, Active, Completed)
- Persistent storage using localStorage
- Auto-update UI on every change

---

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES6+)
- Browser localStorage API

---

## 📁 Project Structure

My To-do-app/

│

├── index.html

├── style.css

└── script.js


---

## How It Works

1. Tasks are stored in a JavaScript array called `tasks`.
2. Every change (add, delete, update) updates:
   - The UI
   - The localStorage
3. When the page reloads:
   - Tasks are loaded from localStorage
   - The UI is rendered automatically

---

## Key Concepts Practiced
- State management in JavaScript
- DOM manipulation
- Event handling
- Array methods (filter, splice)
- localStorage persistence
- Code refactoring and clean architecture

---
