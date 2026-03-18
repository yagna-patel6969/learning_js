import { useState } from 'react';
import { summarizeNotes, solveDoubt, enrichTopic } from '../api';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function AIStudyRoom() {
  const [activeTab, setActiveTab] = useState<'summarize' | 'doubt' | 'enrich'>('summarize');
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const tabs = [
    { id: 'summarize' as const, label: '📝 Summarize Notes', desc: 'Paste your notes and get a concise summary' },
    { id: 'doubt' as const, label: '❓ Ask a Doubt', desc: 'Ask any question and get a simple explanation' },
    { id: 'enrich' as const, label: '🌍 Explore Topic', desc: 'Discover real-world uses and importance' },
  ];

  const handleSubmit = async () => {
    if (!input.trim()) return toast.error('Please enter some text first');
    setLoading(true);
    setResult('');
    try {
      let res;
      switch (activeTab) {
        case 'summarize': res = await summarizeNotes(input); break;
        case 'doubt': res = await solveDoubt(input); break;
        case 'enrich': res = await enrichTopic(input); break;
      }
      setResult(res.data.result);
      toast.success('AI response ready! ✨');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'AI request failed. Check your API key.');
    } finally {
      setLoading(false);
    }
  };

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
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        <h2 className="text-3xl font-extrabold mb-2 relative z-10">🧠 AI Study Room</h2>
        <p className="text-gray-400 relative z-10">Your AI-powered study companion. Summarize, learn, and explore.</p>
      </section>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setResult(''); setInput(''); }}
            className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === tab.id ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/20' : 'glass hover:bg-white/10 text-gray-400'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="glass rounded-2xl p-6 mb-6">
        <p className="text-sm text-gray-400 mb-3">{tabs.find(t => t.id === activeTab)?.desc}</p>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          rows={6}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
          placeholder={activeTab === 'summarize' ? 'Paste your study notes here...' : activeTab === 'doubt' ? 'Type your question...' : 'Enter a topic to explore...'}
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="mt-4 px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all disabled:opacity-50"
        >
          {loading ? '✨ Thinking...' : '🚀 Generate'}
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="glass rounded-2xl p-6">
          <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">AI Response</h4>
          <div className="prose prose-invert max-w-none text-gray-300 whitespace-pre-wrap leading-relaxed">
            {result}
          </div>
        </div>
      )}
    </div>
  );
}
