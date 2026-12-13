
import { CheckCircle, XCircle, Clock } from "lucide-react";

function MonitorTable({ monitors }) {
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

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs uppercase text-slate-500 border-b border-slate-800">
              <th className="pb-3">API Name</th>
              <th className="pb-3">Method</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Response Time</th>
            </tr>
          </thead>

          <tbody>
            {monitors.map((monitor) => (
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
                  {monitor.isUp === true ? (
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
              </tr>
            ))}

            {monitors.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-8 text-slate-500">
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
