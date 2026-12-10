
import { useState, useEffect } from "react";
import {
  LayoutDashboard, CalendarDays, BookOpen, BarChart3,
  Settings, CheckCircle2, Circle, Flame, Target,
  Trash2, Plus, ChevronLeft, ChevronRight,
  ClipboardList, Clock3, BookMarked, X
} from "lucide-react";

// ---------- HELPERS ----------

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString().split("T")[0];
}

const initialSubjects = [
  "C++ Programming",
  "Data Structures",
  "Database Management",
  "Operating Systems",
  "Discrete Mathematics",
];

const initialTasks = [
  {
    id: 1,
    title: "Revise Linked Lists",
    subject: "Data Structures",
    dueDate: getToday(),
    completed: true,
  },
  {
    id: 2,
    title: "Practice OOP concepts",
    subject: "C++ Programming",
    dueDate: getToday(),
    completed: false,
  },
  {
    id: 3,
    title: "Study SQL Queries",
    subject: "Database Management",
    dueDate: getToday(),
    completed: false,
  },
];

// ---------- REUSABLE COMPONENTS ----------

function Sidebar({ activeTab, setActiveTab }) {
  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Tasks", icon: CheckCircle2 },
    { name: "Calendar", icon: CalendarDays },
    { name: "Subjects", icon: BookOpen },
    { name: "Analytics", icon: BarChart3 },
  ];

  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-900/70 p-6">
      <div className="mb-12 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white">
          S
        </div>
        <span className="text-xl font-bold text-white">StudyFlow</span>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                activeTab === item.name
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <button
          onClick={() => setActiveTab("Settings")}
          className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm ${
            activeTab === "Settings"
              ? "bg-blue-600 text-white"
              : "text-slate-400 hover:bg-slate-800"
          }`}
        >
          <Settings size={19} />
          Settings
        </button>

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

function PageHeader({ title, description }) {
  return (
    <header className="mb-8">
      <p className="text-sm text-slate-400">StudyFlow Workspace</p>
      <h1 className="mt-2 text-3xl font-bold text-white">{title}</h1>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </header>
  );
}

function StatCard({ title, value, detail, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <Icon className={color} size={21} />
      </div>
      <h2 className="mt-4 text-3xl font-bold text-white">{value}</h2>
      <p className="mt-2 text-xs text-slate-500">{detail}</p>
    </div>
  );
}

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center gap-4 border-b border-slate-800 py-4 last:border-0">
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
          {task.subject} · {task.dueDate || "No date"}
        </p>
      </div>

      <button
        onClick={onDelete}
        type="button"
        aria-label="Delete task"
        className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

// ---------- DASHBOARD ----------

function Dashboard({ tasks, setActiveTab }) {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const todayTasks = tasks.filter(
    (task) => task.dueDate === getToday()
  );

  return (
    <main className="min-w-0 flex-1 p-5 md:p-8">
      <PageHeader
        title="Your Dashboard"
        description="Plan your work. Track your progress."
      />

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={tasks.length}
          detail="All your study tasks"
          icon={ClipboardList}
          color="text-blue-400"
        />
        <StatCard
          title="Completed"
          value={completed}
          detail="Tasks finished"
          icon={CheckCircle2}
          color="text-emerald-400"
        />
        <StatCard
          title="Pending"
          value={pending}
          detail="Tasks remaining"
          icon={Clock3}
          color="text-orange-400"
        />
        <StatCard
          title="Progress"
          value={`${progress}%`}
          detail="Overall completion"
          icon={Target}
          color="text-purple-400"
        />
      </div>

      <div className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-white">Overall Progress</h2>
          <span className="text-blue-400">{progress}%</span>
        </div>
        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-blue-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-white">Today's Tasks</h2>
          <button
            onClick={() => setActiveTab("My Tasks")}
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            View all <ChevronRight className="inline" size={16} />
          </button>
        </div>

        {todayTasks.length === 0 ? (
          <p className="py-6 text-center text-slate-500">
            No tasks scheduled for today.
          </p>
        ) : (
          todayTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => {}}
              onDelete={() => {}}
            />
          ))
        )}
      </section>
    </main>
  );
}

// ---------- MY TASKS ----------

function TasksPage({ tasks, subjects, addTask, toggleTask, deleteTask }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState(subjects[0] || "Other");
  const [dueDate, setDueDate] = useState(getToday());
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (!subjects.includes(subject)) {
      setSubject(subjects[0] || "Other");
    }
  }, [subjects, subject]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) return;

    addTask({
      id: Date.now(),
      title: title.trim(),
      subject,
      dueDate,
      completed: false,
    });

    setTitle("");
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  return (
    <main className="min-w-0 flex-1 p-5 md:p-8">
      <PageHeader
        title="My Tasks"
        description="Create, organise and complete your study tasks."
      />

      <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="mb-5 font-semibold text-white">Add a New Task</h2>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you need to study?"
            className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-blue-500"
          />

          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
          >
            {subjects.length === 0 && <option value="Other">Other</option>}
            {subjects.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 p-3 text-white"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 p-3 font-medium text-white hover:bg-blue-500"
          >
            <Plus size={18} /> Add Study Task
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-white">Your Task List</h2>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm text-white"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </div>

        {filteredTasks.length === 0 ? (
          <p className="py-8 text-center text-slate-500">
            No tasks found.
          </p>
        ) : (
          filteredTasks.map((task) => (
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

// ---------- CALENDAR ----------

function CalendarPage({ tasks }) {
  const [month, setMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(getToday());

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const selectedTasks = tasks.filter(
    (task) => task.dueDate === selectedDate
  );

  function changeMonth(amount) {
    setMonth(new Date(year, monthIndex + amount, 1));
  }

  return (
    <main className="min-w-0 flex-1 p-5 md:p-8">
      <PageHeader
        title="Calendar"
        description="Keep track of your study schedule and deadlines."
      />

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-6 flex items-center justify-between">
          <button onClick={() => changeMonth(-1)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800">
            <ChevronLeft />
          </button>

          <h2 className="text-lg font-semibold text-white">
            {month.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
          </h2>

          <button onClick={() => changeMonth(1)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-800">
            <ChevronRight />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="py-2 text-xs font-semibold text-slate-500">
              {day}
            </div>
          ))}

          {calendarDays.map((day, index) => {
            if (!day) {
              return <div key={`empty-${index}`} />;
            }

            const date = `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const hasTasks = tasks.some((task) => task.dueDate === date);

            return (
              <button
                key={date}
                onClick={() => setSelectedDate(date)}
                className={`relative rounded-xl py-3 text-sm transition ${
                  selectedDate === date
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                {day}
                {hasTasks && (
                  <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-400" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="mb-4 font-semibold text-white">
          Tasks for {selectedDate}
        </h2>

        {selectedTasks.length === 0 ? (
          <p className="py-5 text-slate-500">No tasks scheduled for this date.</p>
        ) : (
          selectedTasks.map((task) => (
            <div key={task.id} className="border-b border-slate-800 py-3 last:border-0">
              <p className="font-medium text-white">{task.title}</p>
              <p className="mt-1 text-xs text-slate-500">
                {task.subject} · {task.completed ? "Completed" : "Pending"}
              </p>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

// ---------- SUBJECTS ----------

function SubjectsPage({ subjects, tasks, addSubject, deleteSubject }) {
  const [newSubject, setNewSubject] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!newSubject.trim()) return;

    const result = addSubject(newSubject.trim());
    if (result) setNewSubject("");
  }

  return (
    <main className="min-w-0 flex-1 p-5 md:p-8">
      <PageHeader
        title="Subjects"
        description="Organise your learning by subject."
      />

      <form onSubmit={handleSubmit} className="mb-8 flex flex-col gap-3 sm:flex-row">
        <input
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
          placeholder="Enter a new subject"
          className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-900 p-3 text-white outline-none focus:border-blue-500"
        />
        <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-500">
          <Plus size={18} /> Add Subject
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {subjects.map((subject) => {
          const subjectTasks = tasks.filter((task) => task.subject === subject);
          const completed = subjectTasks.filter((task) => task.completed).length;

          return (
            <div key={subject} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <div className="mb-4 flex items-center justify-between">
                <BookMarked className="text-blue-400" size={24} />
                <button
                  onClick={() => deleteSubject(subject)}
                  aria-label={`Delete ${subject}`}
                  className="rounded-lg p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <h3 className="font-semibold text-white">{subject}</h3>
              <p className="mt-2 text-sm text-slate-500">
                {subjectTasks.length} tasks · {completed} completed
              </p>
            </div>
          );
        })}
      </div>

      {subjects.length === 0 && (
        <p className="text-center text-slate-500">No subjects yet. Add one above.</p>
      )}
    </main>
  );
}

// ---------- ANALYTICS ----------

function AnalyticsPage({ tasks, subjects }) {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <main className="min-w-0 flex-1 p-5 md:p-8">
      <PageHeader
        title="Analytics"
        description="Understand your study task performance."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <StatCard title="Total Tasks" value={tasks.length} detail="Created tasks" icon={ClipboardList} color="text-blue-400" />
        <StatCard title="Completed" value={completed} detail="Finished tasks" icon={CheckCircle2} color="text-emerald-400" />
        <StatCard title="Pending" value={pending} detail="Remaining tasks" icon={Clock3} color="text-orange-400" />
      </div>

      <section className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-white">Task Completion</h2>
          <span className="text-blue-400">{progress}%</span>
        </div>
        <div className="mt-4 h-4 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${progress}%` }} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="mb-5 font-semibold text-white">Subject-wise Progress</h2>

        {subjects.map((subject) => {
          const subjectTasks = tasks.filter((task) => task.subject === subject);
          const done = subjectTasks.filter((task) => task.completed).length;
          const percentage = subjectTasks.length
            ? Math.round((done / subjectTasks.length) * 100)
            : 0;

          return (
            <div key={subject} className="mb-6 last:mb-0">
              <div className="mb-2 flex justify-between gap-3 text-sm">
                <span className="text-slate-300">{subject}</span>
                <span className="text-slate-500">{done}/{subjectTasks.length}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-blue-500" style={{ width: `${percentage}%` }} />
              </div>
            </div>
          );
        })}
      </section>
    </main>
  );
}

// ---------- SETTINGS ----------

function SettingsPage() {
  return (
    <main className="min-w-0 flex-1 p-5 md:p-8">
      <PageHeader
        title="Settings"
        description="Manage your StudyFlow workspace."
      />
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h2 className="font-semibold text-white">Local Storage</h2>
        <p className="mt-2 text-sm text-slate-400">
          Your tasks and subjects are saved in this browser.
          Clearing browser site data may remove them.
        </p>
      </div>
    </main>
  );
}

// ---------- MAIN APP ----------

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("studyflow_tasks");
      if (saved !== null) {
        return JSON.parse(saved).map((task) => ({
          ...task,
          dueDate: task.dueDate || getToday(),
        }));
      }
    } catch (error) {
      console.error("Could not load tasks:", error);
    }
    return initialTasks;
  });

  const [subjects, setSubjects] = useState(() => {
    try {
      const saved = localStorage.getItem("studyflow_subjects");
      return saved !== null ? JSON.parse(saved) : initialSubjects;
    } catch (error) {
      console.error("Could not load subjects:", error);
      return initialSubjects;
    }
  });

  useEffect(() => {
    localStorage.setItem("studyflow_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("studyflow_subjects", JSON.stringify(subjects));
  }, [subjects]);

  function addTask(task) {
    setTasks((previous) => [...previous, task]);
  }

  function toggleTask(id) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  }

  function addSubject(subject) {
    if (subjects.some((item) => item.toLowerCase() === subject.toLowerCase())) {
      return false;
    }
    setSubjects((previous) => [...previous, subject]);
    return true;
  }

  function deleteSubject(subject) {
    const inUse = tasks.some((task) => task.subject === subject);
    if (inUse) {
      alert("This subject has tasks assigned to it. Move or delete those tasks first.");
      return;
    }
    setSubjects((previous) => previous.filter((item) => item !== subject));
  }

  const pageProps = {
    tasks,
    subjects,
    addTask,
    toggleTask,
    deleteTask,
    addSubject,
    deleteSubject,
    setActiveTab,
  };

  return (
    <div className="flex min-h-screen bg-slate-950 font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "Dashboard" && <Dashboard {...pageProps} />}
      {activeTab === "My Tasks" && <TasksPage {...pageProps} />}
      {activeTab === "Calendar" && <CalendarPage {...pageProps} />}
      {activeTab === "Subjects" && <SubjectsPage {...pageProps} />}
      {activeTab === "Analytics" && <AnalyticsPage {...pageProps} />}
      {activeTab === "Settings" && <SettingsPage />}
    </div>
  );
}

export default App;
