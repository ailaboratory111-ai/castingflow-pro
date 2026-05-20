import { useState, useEffect } from 'react';
import { supabase } from './services/supabase';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // This hook updates the data every time you change the view (Sidebar click)
  useEffect(() => {
    if (activeView === 'dashboard') return; // Skip fetch for dashboard if logic differs
    fetchTableData(activeView);
  }, [activeView]);

  async function fetchTableData(view) {
    setLoading(true);
    // Maps your sidebar names to your Supabase Table names
    const tableMap = { roles: 'roles', tapelog: 'actors', budget: 'budget' };
    const tableName = tableMap[view];

    if (tableName) {
      console.log(`Attempting to fetch from table: ${tableName}`);
      const { data: fetchedData, error } = await supabase.from(tableName).select('*');
      
      if (error) {
        console.error("Supabase Error:", error);
        alert("Supabase Error: " + error.message);
      } else {
        console.log("Data received from Supabase:", fetchedData);
        setData(fetchedData || []);
      }
    } else {
      setData([]);
    }
    setLoading(false);
  }

  return (
    <div className="flex h-screen w-full bg-[#f3f4f6] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1c3c5c] text-white flex flex-col shadow-2xl z-20">
        <div className="p-8 text-center border-b border-white/10">
          <h1 className="text-xl font-black tracking-widest text-white uppercase">CastingFlow</h1>
          <div className="text-[9px] mt-2 inline-block bg-white/20 px-3 py-1 rounded uppercase tracking-widest font-bold">Studio Edition</div>
        </div>
        
        <nav className="flex-1 p-6 space-y-2">
          {['dashboard', 'roles', 'tapelog', 'budget'].map((view) => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`w-full text-left p-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${
                activeView === view 
                  ? 'bg-white text-[#1c3c5c] shadow-lg' 
                  : 'text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {view}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b px-10 py-8 shadow-sm flex justify-between items-center">
          <h2 className="font-black text-[#1c3c5c] uppercase text-2xl tracking-tighter capitalize">
            {activeView}
          </h2>
          <button className="bg-[#1c3c5c] text-white px-6 py-2 rounded-lg font-black text-[10px] uppercase shadow hover:bg-blue-900 transition">
            + Add New
          </button>
        </header>

        <div className="p-10">
          {loading ? (
            <div className="text-gray-400 font-black animate-pulse uppercase tracking-widest">Syncing Database...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.length > 0 ? (
                data.map((item) => (
                  <div key={item.id} className="bg-white p-8 rounded-3xl shadow-lg border-l-[8px] border-[#1c3c5c] hover:shadow-2xl transition-all hover:scale-[1.02]">
                    {/* Dynamic Rendering based on what we fetched */}
                    <h3 className="font-black text-gray-900 uppercase text-lg leading-tight">
                      {item.name || item.role_name || item.cast_id || "Untitled Entry"}
                    </h3>
                    <p className="text-[10px] text-[#1c3c5c] font-black uppercase mt-2 bg-blue-50 inline-block px-3 py-1 rounded">
                      {item.role || "Entry"}
                    </p>
                  </div>
                ))
              ) : (
                <div className="col-span-3 text-center py-20">
                  <p className="text-gray-400 font-bold uppercase tracking-widest">
                    {activeView === 'dashboard' ? 'Welcome to your studio dashboard.' : 'No data in this category.'}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;