# Taskr

Taskr is a lightweight, responsive task manager for focusing on what matters. Add tasks, set priorities and due dates, and keep track of what is still open or already done.

**Live app:** [mohammed-todo.netlify.app](https://mohammed-todo.netlify.app/)

## Features

- Create, complete, and delete tasks.
- Assign **High**, **Medium**, or **Low** priority.
- Set an optional due date and time, with visual indicators for overdue, due-today, and upcoming tasks.
- Filter the list by status or priority, and clear completed tasks.
- See total, open, and completed task counts.
- Choose from 14 color themes (8 dark, 6 light), each with a live preview, and mark your favorites with a star. The star button in the header jumps to your next favorite theme.
- Tag each task with an optional **study subject** (Math, Arabic, English, Physics, Chemistry, Biology, Computer, Islamic Education, Social Studies), add your own subjects, and filter the list by subject.
- Switch to a minimal **Focus mode** with light and dark themes, while keeping the same saved tasks.
- Use the interface in 26 languages, including Arabic with right-to-left layout.
- Keep tasks and preferences in browser storage between visits.

## Run locally

Taskr is a static website with no build step or package installation required.

The app is organized into `index.html`, `css/style.css`, and `js/app.js`. The standalone `todo.html` page keeps its styles in `css/todo/` and its app and translations in `js/todo/`.

1. Clone or download this repository.
2. Open `index.html` in a browser.

Alternatively, serve the repository root with Python:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Data and privacy

Taskr stores tasks, subjects, theme, favorite themes, and language preferences in your browser's `localStorage`. There is no account or server-side synchronization, so this data is specific to the browser and device where it was created. Clearing the browser's site data will remove it.

## Built with

- HTML
- CSS
- Vanilla JavaScript
