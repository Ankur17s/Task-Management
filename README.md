# Task Management Dashboard

A modern, responsive, feature-rich task management dashboard built with React, TypeScript, and Vite.

This application allows users to create, organize, track, filter, sort, and manage tasks with smooth animations, drag-and-drop interactions, dark mode support, and persistent local storage.

---

# Live Features

## 1. Task Creation

Create tasks with form validation.

### Fields

- Title (required, minimum 3 characters)
- Description (required)
- Priority
  - Low
  - Medium
  - High
- Due Date
  - Date picker
  - Past dates disabled

### Features

- Inline validation errors
- Success toast after creation
- Form reset after successful submit
- Default task status = Pending

---

## 2. Task Display

Supports two view modes:

### List View

Shows:

- Title
- Description
- Priority
- Due date
- Status

### Card View

Shows:

- Priority badge
- Due date
- Completion state

### Visual Indicators

Priority colors:

- Low → Green
- Medium → Yellow
- High → Red

Completed tasks:

- Strikethrough text
- Reduced opacity

---

## 3. Edit Task

- Edit task using animated modal
- Prefilled form
- Validation on update
- Instant UI update

---

## 4. Delete Task

- Confirmation dialog before deletion
- Toast notification after delete

---

## 5. Task Status Management

Users can:

- Mark Complete
- Mark Incomplete

Features:

- Optimistic updates
- Instant UI feedback

---

## 6. Search

Real-time search with debouncing.

Searches:

- Title
- Description

---

## 7. Filters

### Status Filter

- All
- Pending
- Completed

### Priority Filter

- All
- Low
- Medium
- High

Multiple filters work together.

---

## 8. Sorting

Sort tasks by:

- Due Date
- Priority
- Creation Time

Supports:

- Ascending
- Descending

---

## 9. Dashboard Statistics

Animated stat cards:

- Total Tasks
- Pending Tasks
- Completed Tasks

---

## 10. Drag and Drop

- Reorder tasks
- Smooth drag interactions
- Persisted ordering

---

## 11. Data Persistence

Uses localStorage to persist:

- Tasks
- Filters
- Sorting
- Theme
- View mode

Restores automatically on refresh.

---

## 12. Theme Support

Supports:

- Light mode
- Dark mode

Theme preference is persisted.

---

## 13. Responsive Design

Mobile-first responsive UI.

Supports:

- Mobile
- Tablet
- Desktop

---

## 14. Animations

Smooth animations powered by Framer Motion.

Includes:

- Task add/remove
- Modal transitions
- View switching
- Filter transitions
- Drag interactions

---

## 15. Testing

Unit tests included for:

- Task creation
- Task deletion
- Search
- Filters
- Status changes

---

# Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- React Hook Form
- Zod
- Framer Motion
- dnd-kit
- Radix UI
- Sonner

---

# Folder Structure

```txt
src/
├── components/
├── features/tasks/
│   ├── components/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── store/
│   └── tests/
├── hooks/
├── lib/
├── pages/
├── styles/
└── App.tsx
```

---

# Installation

## Clone repository

```bash
git clone <repository-url>
cd task-dashboard
```

---

## Install dependencies

```bash
npm install
```

---

## Run development server

```bash
npm run dev
```

Application will run at:

```txt
http://localhost:5173
```

---

## Build production

```bash
npm run build
```

---

## Preview production build

```bash
npm run preview
```

---

# Author

Ankur Srivastav

Frontend Developer