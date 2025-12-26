
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import GlowButton from '../components/GlowButton';

const Admin: React.FC = () => {
  const { user } = useAuth();
  const { editors, ratings, transactions, registeredUsers, removeEditor, addEditor } = useData();
  const [activeTab, setActiveTab] = useState<'editors' | 'users' | 'transactions' | 'ratings'>('editors');
  const [newEditorName, setNewEditorName] = useState('');

  if (!user?.isAdmin) {
    return (
      <div className="pt-40 text-center">
        <h1 className="text-4xl text-red-500 font-black uppercase">Unauthorized Access</h1>
        <p className="text-gray-400 mt-4">You do not have permission to view this page.</p>
      </div>
    );
  }

  const handleAddEditor = () => {
    if (!newEditorName) return;
    addEditor({
      id: Date.now().toString(),
      name: newEditorName,
      videoUrl: 'https://vimeo.com/839077063',
      thumbnailUrl: `https://picsum.photos/seed/${Date.now()}/800/450`,
      votes: 0
    });
    setNewEditorName('');
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12 border-b border-white/10 pb-8">
        <div>
          <h1 className="text-5xl font-black uppercase italic tracking-tighter">
            Admin <span className="text-[#39FF14] neon-text">Panel</span>
          </h1>
          <p className="text-gray-500 mt-2 font-mono text-sm tracking-widest">LOGGED IN AS: {user.email}</p>
        </div>

        <div className="flex gap-2 bg-black p-1 rounded-xl border border-white/5 overflow-x-auto max-w-full">
          {['editors', 'users', 'transactions', 'ratings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === tab ? 'bg-[#39FF14] text-black' : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="glass rounded-[40px] p-8 border border-white/5 min-h-[600px]">
        {activeTab === 'editors' && (
          <div className="space-y-8">
            <div className="flex gap-4 p-6 glass rounded-2xl border border-[#39FF14]/10">
              <input 
                value={newEditorName}
                onChange={(e) => setNewEditorName(e.target.value)}
                placeholder="New Editor Name..." 
                className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 font-bold text-white focus:border-[#39FF14] outline-none"
              />
              <GlowButton onClick={handleAddEditor}>Add Editor</GlowButton>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {editors.map(editor => (
                <div key={editor.id} className="bg-black/40 p-6 rounded-2xl border border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <img src={editor.thumbnailUrl} className="w-24 h-16 object-cover rounded-lg" />
                    <div>
                      <h4 className="text-xl font-bold uppercase italic">{editor.name}</h4>
                      <p className="text-[#39FF14] font-mono text-xs">{editor.votes} VOTES</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeEditor(editor.id)}
                    className="text-red-500 hover:text-red-400 font-bold uppercase text-xs tracking-widest bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-xs font-bold uppercase text-gray-500 tracking-widest">
                  <th className="pb-4 px-4">User</th>
                  <th className="pb-4 px-4">Email</th>
                  <th className="pb-4 px-4">Role</th>
                  <th className="pb-4 px-4">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {registeredUsers.map((u) => (
                  <tr key={u.id} className="group hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 flex items-center gap-3">
                      <img src={u.picture} className="w-8 h-8 rounded-full border border-[#39FF14]/30" />
                      <span className="font-bold uppercase text-sm">{u.name}</span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-400">{u.email}</td>
                    <td className="py-4 px-4">
                       <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${u.isAdmin ? 'bg-[#39FF14]/20 text-[#39FF14]' : 'bg-gray-800 text-gray-400'}`}>
                        {u.isAdmin ? 'Admin' : 'User'}
                       </span>
                    </td>
                    <td className="py-4 px-4 text-xs font-mono text-gray-500">
                      {new Date((u as any).lastSeen).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-4">
            {transactions.length === 0 ? (
              <p className="text-center text-gray-500 py-20 font-mono">NO TRANSACTIONS RECORDED</p>
            ) : (
              transactions.map(tx => (
                <div key={tx.id} className="bg-black/40 p-6 rounded-2xl border border-white/5 flex items-center justify-between group">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-gray-500 uppercase">TX: {tx.id}</span>
                      <span className="text-[10px] bg-[#39FF14]/10 text-[#39FF14] px-2 rounded uppercase font-bold">{tx.status}</span>
                    </div>
                    <h4 className="text-xl font-bold uppercase">{tx.userName}</h4>
                    <p className="text-gray-400 font-bold text-sm">Package: {tx.package}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 font-mono mb-2">{new Date(tx.timestamp).toLocaleString()}</p>
                    <GlowButton type="outline" className="text-[10px] py-2 px-4">Verify Payment</GlowButton>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'ratings' && (
          <div className="space-y-4">
             {ratings.length === 0 ? (
              <p className="text-center text-gray-500 py-20 font-mono">NO RATINGS YET</p>
            ) : (
              <div className="grid gap-4">
                <div className="bg-[#39FF14]/5 p-6 rounded-2xl border border-[#39FF14]/20 mb-4">
                  <div className="text-xs font-bold text-[#39FF14] uppercase tracking-widest mb-1">Average Platform Rating</div>
                  <div className="text-4xl font-black italic">{(ratings.reduce((acc, r) => acc + r.score, 0) / ratings.length).toFixed(1)} / 5.0</div>
                </div>
                {ratings.map((r, idx) => (
                  <div key={idx} className="bg-black/40 p-6 rounded-2xl border border-white/5 flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold uppercase">{r.userName}</h4>
                      <p className="text-gray-500 text-xs">{new Date(r.timestamp).toLocaleString()}</p>
                    </div>
                    <div className="flex gap-1 text-[#39FF14]">
                      {[...Array(r.score)].map((_, i) => (
                        <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
