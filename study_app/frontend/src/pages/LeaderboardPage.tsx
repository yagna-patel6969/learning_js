import { useState, useEffect } from 'react';
import { getLeaderboard } from '../api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

interface LeaderboardUser {
  _id: string;
  username: string;
  xp: number;
  level: number;
  badges: string[];
}

export default function LeaderboardPage() {
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    getLeaderboard()
      .then(res => setUsers(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div className="min-h-screen bg-background text-gray-100 p-6 md:p-10 font-sans">
      <header className="flex justify-between items-center mb-10">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">A</div>
          <h1 className="text-2xl font-bold tracking-tight">AI Study<span className="text-primary">App</span></h1>
        </Link>
        <Link to="/" className="glass px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-colors">← Dashboard</Link>
      </header>

      <section className="glass rounded-3xl p-8 relative overflow-hidden mb-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <h2 className="text-3xl font-extrabold mb-2 relative z-10">🏆 Leaderboard</h2>
        <p className="text-gray-400 relative z-10">Compete with friends. Climb the ranks. Win prizes!</p>
      </section>

      {loading ? (
        <p className="text-gray-500 text-center">Loading leaderboard...</p>
      ) : users.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center text-gray-500">No users yet. Be the first to earn XP!</div>
      ) : (
        <div className="space-y-3 max-w-2xl mx-auto">
          {users.map((u, i) => {
            const isYou = u._id === user?._id;
            return (
              <div key={u._id} className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${isYou ? 'glass border border-primary/30 bg-primary/5' : 'glass hover:bg-white/[0.03]'}`}>
                <div className="w-10 text-center font-bold text-lg">
                  {i < 3 ? medals[i] : <span className="text-gray-600 font-mono">#{i + 1}</span>}
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${i === 0 ? 'bg-gradient-to-br from-yellow-400 to-amber-600 text-black' : i === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-black' : i === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-800 text-white' : 'bg-gray-800 border border-white/10 text-gray-400'}`}>
                  {u.username.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{u.username} {isYou && <span className="text-primary text-xs">(You)</span>}</div>
                  <div className="text-xs text-gray-500">Level {u.level}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">{u.xp.toLocaleString()}</div>
                  <div className="text-[10px] text-gray-600 uppercase tracking-wider">XP</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
