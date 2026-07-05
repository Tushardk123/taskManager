# TaskFlow - Task Management Web Application

TaskFlow is a responsive and user-friendly Task Management Web Application developed using React and JavaScript. It helps users organize, track, and manage their daily tasks efficiently.

The application allows users to create, edit, delete, search, filter, and update task status. Browser Local Storage is used to preserve task data even after refreshing or reopening the application.

## Features

- Add new tasks
- Edit existing tasks
- Delete tasks with confirmation
- Mark tasks as Completed or Pending
- Search tasks by title and description
- Filter tasks by status and priority
- Task priority levels: Low, Medium, and High
- Dynamic task statistics dashboard
- Local Storage data persistence
- Responsive design for desktop, tablet, and mobile devices
- Modern and user-friendly interface

## Technologies Used

- HTML5
- CSS3
- JavaScript ES6+
- React
- React Hooks
- Vite
- React Icons
- Browser Local Storage

## React Concepts Used

- Functional Components
- useState Hook
- useEffect Hook
- Props
- Event Handling
- Conditional Rendering
- Array `map()`
- Array `filter()`
- Spread Operator
- Component-Based Architecture

## Project Structure

```text
taskManager/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskItem.jsx
│   │   ├── TaskFilter.jsx
│   │   ├── TaskStats.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── public/
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd taskManager
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Application

```bash
npm run dev
```

### 5. Open the Application

Open the local development URL displayed in the terminal.

Usually:

```text
http://localhost:5173
```

## How to Use

1. Enter the task title.
2. Add a task description.
3. Select a due date.
4. Choose the task priority.
5. Click the **Add Task** button.
6. Use the **Edit** button to update a task.
7. Use the **Delete** button to remove a task.
8. Mark tasks as **Completed** or **Pending**.
9. Search tasks using the search bar.
10. Filter tasks based on status or priority.

## Local Storage

TaskFlow uses Browser Local Storage to store task information.

This ensures that task data remains available even after refreshing or reopening the browser.

## Future Enhancements

- User authentication
- Dark mode
- Drag-and-drop task management
- Task categories
- Task notifications and reminders
- Backend integration
- Database support
- Cloud synchronization

## Author

**Tushar D K**

Computer Science and Engineering Graduate

GitHub: Tushardk123

## Project Purpose

This project was developed to demonstrate practical knowledge of React, JavaScript, React Hooks, component-based architecture, state management, event handling, and responsive web development.

## License

This project is created for educational and portfolio purposes.
