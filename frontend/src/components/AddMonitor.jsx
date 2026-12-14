
import { useState } from "react";
import axios from "axios";
import { Plus, X, Globe } from "lucide-react";

const API_URL = "http://localhost:5000/api";

function AddMonitor({ onMonitorAdded }) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!name.trim() || !url.trim()) {
      setError("Please enter both API name and URL.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${API_URL}/monitors`, {
        name: name.trim(),
        url: url.trim(),
        method,
      });

      setSuccess("API registered successfully!");

      setName("");
      setUrl("");
      setMethod("GET");

      if (onMonitorAdded) {
        await onMonitorAdded();
      }

      setTimeout(() => {
        setIsOpen(false);
        setSuccess("");
      }, 1000);

    } catch (err) {
      console.error("API registration error:", err);

      setError(
        err.response?.data?.error ||
        "Unable to register API. Please check the URL and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => {
          setIsOpen(true);
          setError("");
          setSuccess("");
        }}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg transition"
      >
        <Plus size={18} />
        Add New API
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md">

            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <Globe className="text-blue-400" size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-white">
                    Add New API
                  </h2>
                  <p className="text-xs text-slate-400">
                    Register an API for monitoring
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  API Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. JSONPlaceholder"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  API URL
                </label>

                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://api.example.com"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">
                  HTTP Method
                </label>

                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2.5 text-white outline-none focus:border-blue-500"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="DELETE">DELETE</option>
                </select>
              </div>

              {error && (
                <p className="text-sm text-red-400 bg-red-500/10 p-3 rounded-lg">
                  {error}
                </p>
              )}

              {success && (
                <p className="text-sm text-green-400 bg-green-500/10 p-3 rounded-lg">
                  {success}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 border border-slate-700 text-slate-300 py-2.5 rounded-lg hover:bg-slate-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-2.5 rounded-lg"
                >
                  {loading ? "Adding..." : "Add Monitor"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AddMonitor;
