export default function Sidebar({ activeView, setActiveView, userRole }) {
  const navItems = [
    { id: 'dashboard', label: "Dashboard", icon: "📊" },
    { id: 'roles', label: "Roles Masterlist", icon: "📋" },
    { id: 'tapelog', label: "Tape Log", icon: "🎬" },
    { id: 'budget', label: "Cast Budget", icon: "💰" }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white h-screen p-6 flex flex-col">
      <h1 className="text-xl font-black uppercase mb-10 tracking-widest">CastingFlow</h1>
      <nav className="flex-1 space-y-2">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full text-left p-3 rounded-lg font-bold text-sm transition ${
              activeView === item.id ? 'bg-blue-600' : 'hover:bg-slate-800'
            }`}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}