# Task Management Dashboard

A task management app similar to Trello. You can organize projects and move tasks between different status columns.

## How to Run

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## What We Built

- Dashboard showing all projects
- Project page with task columns (To Do, In Progress, Done)
- Forms to add new projects and tasks
- Dark/light theme toggle
- Move tasks between columns by clicking status buttons

## Tech Used

- React
- React Router
- Context API for state
- Vite
- CSS variables for styling

## API

We're using JSONPlaceholder API (https://jsonplaceholder.typicode.com) to load initial data for projects and tasks. Adding/editing/deleting works locally without hitting the API.

## Team

- **Ameen Sakr** - Routing & Layout
  - Set up React Router and navigation
  - Built the navbar and main layout
  - Created the dashboard page structure

- **Ibrahim Elhadad** - API & State
  - Integrated the API service
  - Built DataContext for managing state
  - Added theme switching functionality

- **Saifaldin Elabyad** - UI Components
  - Made ProjectCard and TaskCard components
  - Built the Column component for kanban layout
  - Designed the ProjectTasks page UI

- **Ziad Tabour** - Forms
  - Created the AddTask form
  - Created the AddProject form
  - Handled form validation and submission
