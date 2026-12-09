
# Student Study Planner

A modern, responsive study-task dashboard for organizing assignments and study sessions. Built with React and Vite, Student Study Planner provides a clean dark interface for adding tasks, selecting subjects, tracking completion, and viewing progress at a glance.


## Features

- Add new study tasks with a subject
- Mark tasks as complete or incomplete
- Delete tasks from the task list
- View total tasks, completed tasks, and overall progress
- Choose from common subjects, including C++, Data Structures, DBMS, and Operating Systems
- Browse a responsive desktop and mobile layout
- Uses an in-memory task state; changes reset when the page is refreshed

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

Vite will print the local URL in the terminal, usually [http://localhost:5173](http://localhost:5173).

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
│   ├── assets/
│   │   └── hero.png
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

The dashboard currently stores its task data in React state inside [src/App.jsx](src/App.jsx). Adding, completing, and deleting tasks updates the interface immediately. Data persistence and a backend service can be added later with browser storage or an API.

## Roadmap

- Persist tasks in local storage or a database
- Add task scheduling and due dates
- Support editing existing tasks
- Add filtering and search
- Introduce full calendar and subject views
- Add study analytics and goal tracking
- Add authentication and per-user dashboards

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

