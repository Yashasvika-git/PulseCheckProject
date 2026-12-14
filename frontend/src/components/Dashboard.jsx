
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Activity,
  Server,
  CheckCircle,
  XCircle,
  Clock,
  RefreshCw,
} from "lucide-react";

import Sidebar from "./Sidebar";
import StatCard from "./StatCard";
import MonitorTable from "./MonitorTable";
import AnalyticsChart from "./AnalyticsChart";
import AddMonitor from "./AddMonitor";
const API_URL = "http://localhost:5000/api";

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [monitors, setMonitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchDashboardData() {
    try {
      setError("");

      const [summaryResponse, monitorsResponse] = await Promise.all([
        axios.get(`${API_URL}/dashboard`),
        axios.get(`${API_URL}/monitors`),
      ]);

      const monitorList = monitorsResponse.data;

      const monitorsWithLatestLogs = await Promise.all(
        monitorList.map(async (monitor) => {
          try {
            const logsResponse = await axios.get(
              `${API_URL}/monitors/${monitor.id}/logs`
            );

            const latestLog = logsResponse.data[0];

            return {
              ...monitor,
              isUp: latestLog ? latestLog.isUp : null,
              responseTime: latestLog
                ? latestLog.responseTime
                : null,
            };
          } catch {
            return {
              ...monitor,
              isUp: null,
              responseTime: null,
            };
          }
        })
      );

      setSummary(summaryResponse.data);
      setMonitors(monitorsWithLatestLogs);
    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError("Unable to load dashboard. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboardData();

    const interval = setInterval(fetchDashboardData, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar />

      <main className="flex-1 p-8">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Dashboard
            </h1>
            <p className="text-slate-400 mt-2">
              Monitor your APIs and track their performance.
            </p>
          </div>

          <div className="flex gap-3">
  <AddMonitor onMonitorAdded={fetchDashboardData} />

  <button
    onClick={fetchDashboardData}
    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
  >
    <RefreshCw size={17} />
    Refresh
  </button>
</div>
        </div>

        {error && (
          <p className="bg-red-500/10 text-red-400 border border-red-500/30 p-4 rounded-lg mb-6">
            {error}
          </p>
        )}

        {loading ? (
          <p className="text-slate-400">Loading dashboard...</p>
        ) : summary ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
              <StatCard
                title="Total APIs"
                value={summary.totalAPIs}
                subtitle="Active monitored APIs"
                icon={Server}
                color="bg-blue-500/20 text-blue-400"
              />

              <StatCard
                title="Healthy APIs"
                value={summary.healthyAPIs}
                subtitle="Currently responding"
                icon={CheckCircle}
                color="bg-green-500/20 text-green-400"
              />

              <StatCard
                title="Failed APIs"
                value={summary.failedAPIs}
                subtitle="Latest check failed"
                icon={XCircle}
                color="bg-red-500/20 text-red-400"
              />

              <StatCard
                title="Avg Response Time"
                value={`${summary.averageResponseTime} ms`}
                subtitle="Across latest API checks"
                icon={Clock}
                color="bg-purple-500/20 text-purple-400"
              />
            </div>

            <MonitorTable
  monitors={monitors}
  onMonitorChanged={fetchDashboardData}
/>
            <AnalyticsChart monitors={monitors} />
            <div className="mt-6 text-sm text-slate-500 flex items-center gap-2">
              <Activity size={16} />
              Dashboard refreshes automatically every 30 seconds.
            </div>
          </>
        ) : null}
      </main>
    </div>
  );
}

export default Dashboard;
