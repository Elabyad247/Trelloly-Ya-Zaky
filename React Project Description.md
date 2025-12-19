# React Final Project – Task Management Dashboard

# (Mini Trello)

## 1. Project Overview

Students will build a Task Management Dashboard inspired by Trello and Asana (simplified
version). The application should be a Single Page Application (SPA) using React, displaying
projects and tasks fetched from a free public API. Students can add and manage tasks
locally.

## 2. Main Features

### 1) Dashboard – Projects List Page (/)

```
 Display list of projects fetched from API.
 Each project shown in a ProjectCard.
 Card contains: title, short description, tasks count, and a “View Tasks” button.
 Button to navigate to Add Project page.
```

### 2) Project Tasks Page (/project/:id)

```
 Display title of the selected project.
 Show three task columns:
o To Do
o In Progress
o Done
 Each task displayed in a TaskCard (title, description, status, actions).
 Functionality to move tasks between columns (local state).
 Functionality to delete tasks (local state).
 Button to navigate to Add Task page.
```

### 3) Add Task Page (/add-task)

```
 Form fields:
o Task Title
o Task Description
o Select Project (dropdown)
o Select Status (To Do, In Progress, Done)
 On submit: add task to local state and redirect to project page.
```

### 4) Add Project Page (/add-project)

```
 Form fields:
```

```
o Project Title
o Project Description
 On submit: add project to local state and redirect to Dashboard.
```

## 3. API Requirements

Students must **search for and choose a suitable free public API** that provides data they
can use for: - Projects list - Tasks list

### Guidelines for choosing the API:

```
 It must be free and public (no authentication required).
 It should provide JSON data.
 Students may use an existing public API or create a simple one using tools like
MockAPI.io.
 Only GET requests are required; adding/editing/deleting can be handled locally in
React.
```

### Examples (not required to use):

```
 DummyJSON API
 MockAPI.io (recommended if students want to create their own schema)
```

## 5. Team Structure (4 members)

```
 Member 1: Routing & Layout (Navbar, page structure)
 Member 2: UI Components (ProjectCard, TaskCard, Columns)
 Member 3: API & State Logic (fetching, organizing tasks)
 Member 4: Forms (Add Task, Add Project)
```

## 6. Deliverables

```
 GitHub Repository link
 Running project version
 README including: summary, run instructions, team roles
```

## 7. Optional Bonus Features

```
 Search for tasks
 Dark mode
 Drag & Drop tasks
 Saving to LocalStorage
```

## 8. Notes

```
 No backend required
 Deployment is optional but recommended
 UI libraries (Material UI, Ant Design) are NOT allowed
 You may use CSS, Tailwind, or Bootstrap
```
