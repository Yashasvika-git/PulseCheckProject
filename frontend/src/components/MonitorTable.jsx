
import { useState } from "react";
import axios from "axios";

import {
  CheckCircle,
  XCircle,
  Clock,
  Pause,
  Play,
  Trash2,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function MonitorTable({ monitors, onMonitorChanged }) {
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState("");

  async function handleStatusChange(monitor) {
    try {
      setError("");
      setLoadingId(monitor.id);

      await axios.patch(
        `${API_URL}/monitors/${monitor.id}/status`,
        {
          isActive: !monitor.isActive,
        }
      );

      await onMonitorChanged();
    } catch (err) {
      console.error("Status update error:", err);
      setError("Unable to update monitor status.");
    } finally {
      setLoadingId(null);
    }
  }

  async function handleDelete(monitor) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${monitor.name}"? Its monitoring history will also be deleted.`
    );

    if (!confirmed) return;

    try {
      setError("");
      setLoadingId(monitor.id);

      await axios.delete(
        `${API_URL}/monitors/${monitor.id}`
      );

      await onMonitorChanged();
    } catch (err) {
      console.error("Delete error:", err);
      setError("Unable to delete this monitor.");
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Monitored APIs
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Current API health status
          </p>
        </div>

        <span className="text-sm text-blue-400">
          {monitors.length} APIs
        </span>
      </div>

      {error && (
        <p className="text-sm text-red-400 bg-red-500/10 p-3 rounded-lg mb-4">
          {error}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs uppercase text-slate-500 border-b border-slate-800">
              <th className="pb-3">API Name</th>
              <th className="pb-3">Method</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Response Time</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {monitors.map((monitor) => {
              const isLoading = loadingId === monitor.id;

              return (
                <tr
                  key={monitor.id}
                  className="border-b border-slate-800 last:border-0"
                >
                  <td className="py-4">
                    <p className="text-sm font-medium text-white">
                      {monitor.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {monitor.url}
                    </p>
                  </td>

                  <td className="text-sm text-slate-400">
                    {monitor.method}
                  </td>

                  <td>
                    {!monitor.isActive ? (
                      <span className="flex items-center gap-2 text-yellow-400 text-sm">
                        <Pause size={16} /> Paused
                      </span>
                    ) : monitor.isUp === true ? (
                      <span className="flex items-center gap-2 text-green-400 text-sm">
                        <CheckCircle size={16} /> Healthy
                      </span>
                    ) : monitor.isUp === false ? (
                      <span className="flex items-center gap-2 text-red-400 text-sm">
                        <XCircle size={16} /> Failed
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 text-yellow-400 text-sm">
                        <Clock size={16} /> Not checked
                      </span>
                    )}
                  </td>

                  <td className="text-sm text-slate-300">
                    {monitor.responseTime !== null &&
                    monitor.responseTime !== undefined
                      ? `${monitor.responseTime} ms`
                      : "—"}
                  </td>

                  <td>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleStatusChange(monitor)}
                        disabled={isLoading}
                        title={monitor.isActive ? "Pause monitoring" : "Resume monitoring"}
                        className={`p-2 rounded-lg transition disabled:opacity-50 ${
                          monitor.isActive
                            ? "text-yellow-400 hover:bg-yellow-500/10"
                            : "text-green-400 hover:bg-green-500/10"
                        }`}
                      >
                        {monitor.isActive ? (
                          <Pause size={17} />
                        ) : (
                          <Play size={17} />
                        )}
                      </button>

                      <button
                        onClick={() => handleDelete(monitor)}
                        disabled={isLoading}
                        title="Delete monitor"
                        className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition disabled:opacity-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {monitors.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-8 text-slate-500">
                  No APIs registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MonitorTable;
