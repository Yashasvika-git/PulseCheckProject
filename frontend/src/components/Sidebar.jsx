
import {
  Activity,
  LayoutDashboard,
  Server,
  ChartNoAxesCombined,
  Settings,
  ShieldCheck,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
      
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Activity size={24} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-white">PulseCheck</h1>
          <p className="text-xs text-slate-400">API Monitoring</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <p className="text-xs uppercase text-slate-500 mb-3">
          Menu
        </p>

        <div className="flex items-center gap-3 bg-blue-600 text-white p-3 rounded-lg">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>

        <div className="flex items-center gap-3 text-slate-400 hover:bg-slate-800 hover:text-white p-3 rounded-lg cursor-pointer">
          <Server size={20} />
          <span>Monitors</span>
        </div>

        <div className="flex items-center gap-3 text-slate-400 hover:bg-slate-800 hover:text-white p-3 rounded-lg cursor-pointer">
          <ChartNoAxesCombined size={20} />
          <span>Analytics</span>
        </div>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-slate-800 pt-5 space-y-3">
        <div className="flex items-center gap-3 text-slate-400 p-2">
          <Settings size={19} />
          <span>Settings</span>
        </div>

        <div className="bg-slate-800 rounded-lg p-3">
          <div className="flex items-center gap-2 text-green-400">
            <ShieldCheck size={18} />
            <span className="text-sm font-medium">System Active</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Monitoring services running
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
