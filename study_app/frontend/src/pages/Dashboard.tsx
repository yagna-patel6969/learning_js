import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTasks, createTask, updateTask, deleteTask } from '../api';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

interface Task {
  _id: string;
  title: string;
  description?: string;
  priority: string;
  status: string;
  deadline?: string;
}

const priorityColors: Record<string, string> = {
  low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20',
  medium: 'bg-blue-500/20 text-blue-400 border-blue-500/20',
  high: 'bg-amber-500/20 text-amber-400 border-amber-500/20',
  urgent: 'bg-red-500/20 text-red-400 border-red-500/20',
};

const xpMap: Record<string, number> = { low: 10, medium: 20, high: 50, urgent: 100 };

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium', deadline: '' });
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTask(form);
      toast.success('Task created! 🎯');
      setForm({ title: '', description: '', priority: 'medium', deadline: '' });
      setShowForm(false);
      fetchTasks();
    } catch {
      toast.error('Failed to create task');
    }
  };

  const handleComplete = async (task: Task) => {
    try {
      const res = await updateTask(task._id, { status: 'completed' });
      toast.success(`Done! +${res.data.xpResult?.xpGained || xpMap[task.priority]} XP 🏆`);
      fetchTasks();
    } catch {
      toast.error('Failed to update');
    }
  };

  const handlePostpone = async (task: Task) => {
    try {
      await updateTask(task._id, { status: 'postponed' });
      toast('Task postponed ⏭️');
      fetchTasks();
    } catch {
      toast.error('Failed to postpone');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      toast.success('Task removed');
      fetchTasks();
    } catch {
      toast.error('Failed to delete');
    }
  };

  const pending = tasks.filter(t => t.status === 'pending' || t.status === 'ongoing');
  const completed = tasks.filter(t => t.status === 'completed');

  return (
    <div className="min-h-screen bg-background text-gray-100 p-6 md:p-10 font-sans">
      {/* Header */}
      <header className="flex flex-wrap justify-between items-center mb-10 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">A</div>
          <h1 className="text-2xl font-bold tracking-tight">AI Study<span className="text-primary">App</span></h1>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <Link to="/leaderboard" className="glass px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">🏆 Leaderboard</Link>
          <Link to="/ai" className="glass px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">🧠 AI Study Room</Link>
          <div className="glass px-4 py-2 rounded-full text-sm font-medium">⭐ {user?.xp || 0} XP</div>
          <button onClick={logout} className="text-sm text-gray-500 hover:text-red-400 transition-colors">Logout</button>
        </div>
      </header>

      {/* Welcome */}
      <section className="glass rounded-3xl p-8 relative overflow-hidden mb-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -ml-20 -mb-20"></div>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-2">Welcome back, {user?.username}! 🚀</h2>
          <p className="text-gray-400 mb-6">You have {pending.length} pending task{pending.length !== 1 && 's'} and {completed.length} completed.</p>
          <button onClick={() => setShowForm(!showForm)} className="bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors shadow-xl shadow-white/5 active:scale-95">
            {showForm ? 'Cancel' : '+ Add New Task'}
          </button>
        </div>
      </section>

      {/* Create task form */}
      {showForm && (
        <form onSubmit={handleCreate} className="glass rounded-2xl p-6 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Task title *" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 transition-all" />
            <input type="text" placeholder="Description (optional)" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 transition-all" />
            <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all">
              <option value="low" className="bg-surface">Low Priority (+10 XP)</option>
              <option value="medium" className="bg-surface">Medium Priority (+20 XP)</option>
              <option value="high" className="bg-surface">High Priority (+50 XP)</option>
              <option value="urgent" className="bg-surface">Urgent (+100 XP)</option>
            </select>
            <input type="date" value={form.deadline} onChange={e => setForm({ ...form, deadline: e.target.value })}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all" />
          </div>
          <button type="submit" className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all">
            Create Task
          </button>
        </form>
      )}

      {/* Pending Tasks */}
      <section className="mb-10">
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-bold flex items-center gap-2"><div className="w-2 h-6 bg-accent rounded-full"></div> Pending Tasks ({pending.length})</h3>
        </div>
        {loading ? (
          <p className="text-gray-500">Loading tasks...</p>
        ) : pending.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center text-gray-500">No pending tasks! Add one above 🎉</div>
        ) : (
          <div className="space-y-3">
            {pending.map(task => (
              <div key={task._id} className="glass p-5 rounded-2xl flex flex-wrap items-center justify-between gap-3 group hover:bg-white/[0.03] transition-colors border border-transparent hover:border-white/10">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <button onClick={() => handleComplete(task)} className="w-6 h-6 rounded-full border-2 border-gray-600 hover:border-primary hover:bg-primary/20 transition-all flex-shrink-0" title="Mark Complete"></button>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-lg truncate">{task.title}</h4>
                    {task.description && <p className="text-sm text-gray-500 truncate">{task.description}</p>}
                    {task.deadline && <p className="text-xs text-gray-600 mt-1">📅 {new Date(task.deadline).toLocaleDateString()}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`px-3 py-1 rounded-lg text-xs font-bold border ${priorityColors[task.priority]}`}>+{xpMap[task.priority]} XP</div>
                  <button onClick={() => handlePostpone(task)} className="text-xs text-gray-500 hover:text-yellow-400 transition-colors px-2 py-1 rounded-lg hover:bg-yellow-400/10">⏭️</button>
                  <button onClick={() => handleDelete(task._id)} className="text-xs text-gray-500 hover:text-red-400 transition-colors px-2 py-1 rounded-lg hover:bg-red-400/10">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Completed Tasks */}
      {completed.length > 0 && (
        <section>
          <h3 className="text-xl font-bold flex items-center gap-2 mb-4"><div className="w-2 h-6 bg-emerald-500 rounded-full"></div> Completed ({completed.length})</h3>
          <div className="space-y-3 opacity-60">
            {completed.map(task => (
              <div key={task._id} className="glass p-4 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/30 flex items-center justify-center text-emerald-400 text-xs">✓</div>
                  <span className="line-through text-gray-400">{task.title}</span>
                </div>
                <button onClick={() => handleDelete(task._id)} className="text-xs text-gray-600 hover:text-red-400 transition-colors">🗑️</button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
