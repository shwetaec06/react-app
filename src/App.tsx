import { FormEvent, useMemo, useState } from 'react';

type Task = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
};

type TaskInput = {
  title: string;
  description: string;
};

const emptyInput: TaskInput = {
  title: '',
  description: ''
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [form, setForm] = useState<TaskInput>(emptyInput);
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);

  const isEditing = editingTaskId !== null;

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;

    return {
      total,
      completed,
      pending: total - completed
    };
  }, [tasks]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = form.title.trim();
    const description = form.description.trim();

    if (!title || !description) {
      return;
    }

    if (isEditing) {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === editingTaskId ? { ...task, title, description } : task
        )
      );
      setEditingTaskId(null);
    } else {
      const newTask: Task = {
        id: Date.now(),
        title,
        description,
        completed: false
      };

      setTasks((prevTasks) => [newTask, ...prevTasks]);
    }

    setForm(emptyInput);
  };

  const handleEdit = (task: Task) => {
    setForm({ title: task.title, description: task.description });
    setEditingTaskId(task.id);
  };

  const handleDelete = (id: number) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    if (editingTaskId === id) {
      setEditingTaskId(null);
      setForm(emptyInput);
    }
  };

  const handleToggleStatus = (id: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setForm(emptyInput);
  };

  return (
    <main className="container">
      <header>
        <h1>Task CRUD App</h1>
        <p>Create, update, complete, and delete tasks with React + TypeScript.</p>
      </header>

      <section className="panel">
        <h2>{isEditing ? 'Edit Task' : 'Add Task'}</h2>
        <form onSubmit={handleSubmit} className="form">
          <label>
            Title
            <input
              type="text"
              value={form.title}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, title: event.target.value }))
              }
              placeholder="e.g. Build user dashboard"
            />
          </label>

          <label>
            Description
            <textarea
              value={form.description}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, description: event.target.value }))
              }
              placeholder="Describe what needs to be done"
            />
          </label>

          <div className="row">
            <button type="submit">{isEditing ? 'Update Task' : 'Create Task'}</button>
            {isEditing && (
              <button type="button" className="secondary" onClick={handleCancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>Tasks</h2>
        <p className="stats">
          Total: {stats.total} · Completed: {stats.completed} · Pending: {stats.pending}
        </p>

        {tasks.length === 0 ? (
          <p className="empty">No tasks yet. Add one above.</p>
        ) : (
          <ul className="taskList">
            {tasks.map((task) => (
              <li key={task.id} className={task.completed ? 'task done' : 'task'}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                </div>
                <div className="row">
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => handleToggleStatus(task.id)}
                  >
                    {task.completed ? 'Mark Pending' : 'Mark Completed'}
                  </button>
                  <button type="button" className="secondary" onClick={() => handleEdit(task)}>
                    Edit
                  </button>
                  <button type="button" className="danger" onClick={() => handleDelete(task.id)}>
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
