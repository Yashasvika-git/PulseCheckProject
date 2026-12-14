
import { useEffect, useState } from "react";
import axios from "axios";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

const API_URL = "http://localhost:5000/api";

function AnalyticsChart({ monitors }) {
  const [selectedId, setSelectedId] = useState("");
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (monitors.length > 0 && !selectedId) {
      setSelectedId(monitors[0].id);
    }
  }, [monitors, selectedId]);

  useEffect(() => {
    if (!selectedId) return;

    async function fetchLogs() {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `${API_URL}/monitors/${selectedId}/logs`
        );

        setLogs(response.data);
      } catch (err) {
        console.error("Analytics loading error:", err);
        setError("Unable to load monitoring history.");
      } finally {
        setLoading(false);
      }
    }

    fetchLogs();
  }, [selectedId]);

  const recentLogs = [...logs]
    .reverse()
    .slice(-20)
    .map((log, index) => ({
      check: index + 1,
      responseTime: log.responseTime,
      status: log.isUp ? "Successful" : "Failed",
    }));

  const healthData = [
    {
      result: "Successful",
      count: logs.filter((log) => log.isUp).length,
    },
    {
      result: "Failed",
      count: logs.filter((log) => !log.isUp).length,
    },
  ];

  if (monitors.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mt-6">
        <h2 className="text-lg font-semibold text-white">
          Analytics
        </h2>
        <p className="text-slate-400 mt-3">
          Register an API to view analytics.
        </p>
      </div>
    );
  }

  return (
    <section className="mt-8">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-5">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Performance Analytics
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Analyze your API monitoring history.
          </p>
        </div>

        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2"
        >
          {monitors.map((monitor) => (
            <option key={monitor.id} value={monitor.id}>
              {monitor.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading analytics...</p>
      ) : error ? (
        <p className="text-red-400">{error}</p>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-1">
              Response Time Trend
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Latest 20 health checks (milliseconds)
            </p>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={recentLogs}>
                  <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="check"
                    stroke="#94a3b8"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    tick={{ fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      border: "1px solid #334155",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="responseTime"
                    name="Response Time"
                    stroke="#60a5fa"
                    strokeWidth={3}
                    connectNulls
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-1">
              Health Check Results
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Successful and failed monitoring checks
            </p>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={healthData}>
                  <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="result"
                    stroke="#94a3b8"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    stroke="#94a3b8"
                  />
                  <Tooltip />
                  <Bar
                    dataKey="count"
                    name="Checks"
                    fill="#60a5fa"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AnalyticsChart;
