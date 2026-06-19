export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Local Gym Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-wider text-emerald-400">BOLE GYM</h2>
          <nav className="mt-8 space-y-4">
            <a href="/dashboard" className="block p-3 rounded bg-slate-800 font-medium">Dashboard</a>
            <a href="#" className="block p-3 rounded hover:bg-slate-800 text-slate-400">Add Member</a>
            <a href="#" className="block p-3 rounded hover:bg-slate-800 text-slate-400">Payment Logs</a>
          </nav>
        </div>
        <div className="text-xs text-slate-500 border-t border-slate-800 pt-4">
          Addis Ababa, Ethiopia
        </div>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
