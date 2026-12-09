import { useState } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  BarChart3,
  Settings,
  Search,
  Bell,
  Plus,
  Clock3,
  CheckCircle2,
  Circle,
  Flame,
  Target,
  ChevronRight,
  Trash2,
} from "lucide-react";

const tasks = [
  {
    subject: "Data Structures",
    title: "Revise Linked Lists",
    time: "09:00 AM",
    duration: "45 min",
    color: "bg-blue-500",
    completed: true,
  },
  {
    subject: "C++ Programming",
    title: "Practice OOP concepts",
    time: "11:00 AM",
    duration: "60 min",
    color: "bg-purple-500",
    completed: false,
  },
  {
    subject: "Database Management",
    title: "Study SQL Queries",
    time: "02:00 PM",
    duration: "45 min",
    color: "bg-emerald-500",
    completed: false,
  },
  {
    subject: "Operating Systems",
    title: "Revise Process Management",
    time: "04:00 PM",
    duration: "30 min",
    color: "bg-orange-500",
    completed: false,
  },
];

const stats = [
  {
    label: "Tasks Completed",
    value: "12",
    detail: "Out of 16 tasks",
    icon: CheckCircle2,
    color: "text-emerald-400",
  },
  {
    label: "Study Hours",
    value: "4.5h",
    detail: "This week",
    icon: Clock3,
    color: "text-blue-400",
  },
  {
    label: "Current Streak",
    value: "5 days",
    detail: "Keep it going!",
    icon: Flame,
    color: "text-orange-400",
  },
  {
    label: "Weekly Goal",
    value: "75%",
    detail: "15 of 20 hours",
    icon: Target,
    color: "text-purple-400",
  },
];

const week = [
  { day: "Mon", hours: 3 },
  { day: "Tue", hours: 5 },
  { day: "Wed", hours: 4 },
  { day: "Thu", hours: 6 },
  { day: "Fri", hours: 2 },
  { day: "Sat", hours: 4 },
  { day: "Sun", hours: 1 },
];

function Sidebar() {
  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard, active: true },
    { name: "My Tasks", icon: CheckCircle2 },
    { name: "Calendar", icon: CalendarDays },
    { name: "Subjects", icon: BookOpen },
    { name: "Analytics", icon: BarChart3 },
  ];

  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-slate-900/70 p-6">
      <div className="mb-12 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold">
          S
        </div>
        <span className="text-xl font-bold text-white">
          StudyFlow
        </span>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.name}
              href="#"
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                item.active
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </a>
          );
        })}
      </nav>

      <div className="mt-auto">
        <a
          href="#"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-slate-800"
        >
          <Settings size={19} />
          Settings
        </a>
        <div className="mt-6 rounded-xl bg-slate-800 p-4">
          <p className="font-semibold text-white">Stay consistent!</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Small progress every day leads to big results.
          </p>
        </div>
      </div>
    </aside>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{stat.label}</p>
        <Icon className={stat.color} size={21} />
      </div>

      <h2 className="mt-4 text-3xl font-bold text-white">
        {stat.value}
      </h2>

      <p className="mt-2 text-xs text-slate-500">
        {stat.detail}
      </p>
    </div>
  );
}


function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center gap-4 border-b border-slate-800 py-5 last:border-0">

      <div className={`h-10 w-1 rounded-full ${task.color}`} />

      <button onClick={onToggle} type="button">
        {task.completed ? (
          <CheckCircle2 className="text-emerald-400" size={21} />
        ) : (
          <Circle className="text-slate-500" size={21} />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`font-medium ${
          task.completed
            ? "text-slate-500 line-through"
            : "text-white"
        }`}>
          {task.title}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {task.subject}
        </p>
      </div>

      <div className="text-right">
        <p className="text-sm text-slate-300">{task.time}</p>
        <p className="mt-1 text-xs text-slate-500">
          {task.duration}
        </p>
      </div>

      <button
        onClick={onDelete}
        type="button"
        className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>

    </div>
  );
}


function WeeklyProgress() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-white">Weekly Activity</h3>
          <p className="mt-1 text-sm text-slate-500">
            Your study hours this week
          </p>
        </div>
        <BarChart3 className="text-blue-400" />
      </div>

      <div className="mt-8 flex h-44 items-end justify-between gap-3">
        {week.map((item) => (
          <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
            <div className="flex h-full w-full items-end">
              <div
                className="w-full rounded-t-lg bg-blue-500 transition hover:bg-blue-400"
                style={{ height: `${(item.hours / 7) * 100}%` }}
                title={`${item.hours} study hours`}
              />
            </div>
            <span className="text-xs text-slate-500">
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}


function Dashboard() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      subject: "Data Structures",
      title: "Revise Linked Lists",
      time: "09:00 AM",
      duration: "45 min",
      color: "bg-blue-500",
      completed: true,
    },
    {
      id: 2,
      subject: "C++ Programming",
      title: "Practice OOP concepts",
      time: "11:00 AM",
      duration: "60 min",
      color: "bg-purple-500",
      completed: false,
    },
    {
      id: 3,
      subject: "Database Management",
      title: "Study SQL Queries",
      time: "02:00 PM",
      duration: "45 min",
      color: "bg-emerald-500",
      completed: false,
    },
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("C++ Programming");

  function addTask(event) {
    event.preventDefault();

    if (!newTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: newTitle.trim(),
      subject: newSubject,
      time: "Not scheduled",
      duration: "30 min",
      color: "bg-blue-500",
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setNewTitle("");
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  return (
    <main className="min-w-0 flex-1 p-5 md:p-8">

      <header className="mb-8">
        <p className="text-sm text-slate-400">
          StudyFlow Workspace
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white">
          Your Study Tasks
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          Plan your work. Track your progress.
        </p>
      </header>

      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Total Tasks</p>
          <h2 className="mt-2 text-3xl font-bold text-white">
            {tasks.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Completed</p>
          <h2 className="mt-2 text-3xl font-bold text-emerald-400">
            {completedCount}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Progress</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-400">
            {progress}%
          </h2>
        </div>

      </section>

      <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <h2 className="mb-5 text-lg font-semibold text-white">
          Add a New Task
        </h2>

        <form onSubmit={addTask} className="flex flex-col gap-4">

          <input
            type="text"
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
            placeholder="What do you need to study?"
            className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
          />

          <select
            value={newSubject}
            onChange={(event) => setNewSubject(event.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none"
          >
            <option>C++ Programming</option>
            <option>Data Structures</option>
            <option>Database Management</option>
            <option>Operating Systems</option>
            <option>Discrete Mathematics</option>
            <option>Other</option>
          </select>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 p-3 font-medium text-white hover:bg-blue-500"
          >
            <Plus size={18} />
            Add Study Task
          </button>

        </form>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            My Tasks
          </h2>

          <span className="text-sm text-slate-400">
            {tasks.length} tasks
          </span>
        </div>

        {tasks.length === 0 ? (
          <p className="py-8 text-center text-slate-500">
            No tasks yet. Add your first study task!
          </p>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id)}
              onDelete={() => deleteTask(task.id)}
            />
          ))
        )}

      </section>

    </main>
  );
}


function App() {
  return (
    <div className="flex min-h-screen bg-slate-950 font-sans">
      <Sidebar />
      <Dashboard />
    </div>
  );
}

export default App;
