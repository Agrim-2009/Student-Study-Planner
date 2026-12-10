# StudyFlow - Student Study Planner

StudyFlow is a responsive React study-management application for planning academic work, organizing subjects, scheduling deadlines, and tracking learning progress. It includes a complete dark-mode dashboard and navigable modules for tasks, calendar, subjects, analytics, and settings.

## Features

### Dashboard
- View task totals, completed and pending task counts, and overall progress
- See tasks scheduled for the current day
- Navigate quickly to the task module

### My Tasks
- Add tasks with a title, subject, and due date
- Mark tasks as completed or pending
- Delete tasks
- Filter the task list by all, pending, or completed tasks

### Calendar
- Move between months
- Select dates and view tasks scheduled for that date
- Display task indicators on dates that contain tasks

### Subjects
- Add custom subjects
- View task and completion totals for every subject
- Delete subjects that are not currently used by any task

### Analytics
- Review total, completed, and pending task counts
- Track overall task completion
- View subject-wise progress using completion totals

### Settings
- View local browser-storage information for the workspace

Tasks and subjects are persisted in browser `localStorage`, so the workspace remains available after refreshing or reopening the app in the same browser.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) for icons
- [Recharts](https://recharts.org/) for chart components

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Agrim-2009/Student-Study-Planner.git
cd Student-Study-Planner
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite prints the local URL in the terminal, usually [http://localhost:5173](http://localhost:5173).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## How It Works

The application manages study data through React state in [src/App.jsx](src/App.jsx). Every task and subject change is synchronized with browser `localStorage` under the `studyflow_tasks` and `studyflow_subjects` keys.

Navigation updates the active workspace view without routing to a separate URL. Module controls update the shared in-app state immediately, allowing dashboard totals, task lists, calendar markers, subject cards, and analytics to stay consistent.

## Local Data

- Tasks and subjects are stored only in the current browser profile
- The data survives page refreshes and normal browser restarts
- Clearing site data or using private browsing will remove or isolate the saved workspace
- There is currently no server account, cloud sync, or cross-device synchronization

## Roadmap

- Add task editing
- Add search and advanced task filters
- Add study goals and streak tracking
- Add a mobile navigation menu
- Add calendar date navigation shortcuts
- Add authentication and a backend database
- Add data export and import

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes and run the checks:
   ```bash
   npm run lint
   npm run build
   ```
4. Commit your changes and open a pull request.

## Author

- **Agrim Johri**
