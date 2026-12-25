
# TaskFlow - Task Management Application

TaskFlow is a responsive task management application built with
React and Tailwind CSS. It helps users organize daily tasks,
manage priorities, track progress, and improve productivity.

## Features

- Create, view, edit, and delete tasks.
- Interactive dashboard with task summary cards.
- Task priority management: Low, Medium, and High.
- Task status tracking: Pending, In Progress, and Completed.
- Search tasks by title and description.
- Filter tasks by priority and status.
- Sort tasks by title and due date.
- Pagination with five tasks per page.
- Form validation using a reusable custom React hook.
- LocalStorage integration for persistent task data.
- Reusable React components.
- Responsive design for mobile, tablet, and desktop.
- Delete confirmation page.
- User-friendly navigation and empty-state messages.

## Technologies Used

- React.js
- JavaScript (ES6+)
- Tailwind CSS
- React Router DOM
- Lucide React
- Vite
- HTML5
- LocalStorage API

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── SummaryCard.jsx
│   ├── TaskTable.jsx
│   └── TaskForm.jsx
├── Pages/
│   ├── Home.jsx
│   ├── CreateTask.jsx
│   ├── EditTask.jsx
│   └── DeleteTask.jsx
├── hooks/
│   └── useTaskForm.js
├── utils/
│   └── validateTask.js
├── App.jsx
├── index.css
└── main.jsx
```

## Application Routes

| Route | Description |
|-------|-------------|
| / | Task dashboard |
| /create | Create a new task |
| /edit/:id | Edit an existing task |
| /delete/:id | Delete confirmation page |

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd Task-Management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Production Build

To generate a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## How It Works

1. Create a task by entering its title, description,
   priority, status, and due date.
2. View tasks on the dashboard.
3. Search, filter, and sort tasks based on your needs.
4. Edit existing tasks to update their information.
5. Delete tasks through a confirmation page.
6. Task data is automatically saved in LocalStorage
   and remains available after refreshing the browser.

## Data Storage

TaskFlow uses browser LocalStorage to store task data.

No backend server or external database is required.
Task data is stored locally in the user's browser.

## Learning Outcomes

Through this project, I gained practical experience in:

- React component-based architecture.
- State management using useState.
- Side effects using useEffect.
- React Router DOM and dynamic routing.
- CRUD operations.
- Custom React hooks.
- Controlled forms and form validation.
- JavaScript array methods.
- Search, filtering, sorting, and pagination.
- Browser LocalStorage.
- Responsive user interface development.

## Future Enhancements

- User authentication.
- Backend API integration.
- MongoDB database integration.
- Task reminders and notifications.
- Dark mode.
- Drag-and-drop task management.

## Author

**Atchaya Paramaiah**

Computer Science Student | Aspiring Front-End Developer

Developed as an intermediate React project to demonstrate
practical front-end development skills.

---

TaskFlow - Manage. Track. Achieve.
