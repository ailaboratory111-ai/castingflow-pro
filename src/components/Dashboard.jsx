export default function Dashboard() {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-black text-gray-800 uppercase mb-6">Dashboard d'état</h2>
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="text-gray-400 font-bold text-xs uppercase">Total Talents</h3>
          <p className="text-4xl font-black mt-2">0</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="text-gray-400 font-bold text-xs uppercase">Budget Used</h3>
          <p className="text-4xl font-black mt-2">0 MAD</p>
        </div>
      </div>
    </div>
  );
}