import React, { useEffect, useState } from "react";
import API from "../Api";
import { useNavigate } from "react-router-dom";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [reason, setReason] = useState("");
  const [outDate, setOutDate] = useState("");
  const [inDate, setInDate] = useState("");
  const [passes, setPasses] = useState([]);
  const [activeTab, setActiveTab] = useState("apply");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (!user || user.role !== "student") return navigate("/login");
    fetchMy();
  }, []);

  const fetchMy = async () => {
    const res = await API.get("/student/my");
    setPasses(res.data.passes);
  };

  const apply = async () => {
    try {
      await API.post("/student/apply", {
        reason,
        outDate,
        inDate: inDate || null,
      });
      setReason("");
      setOutDate("");
      setInDate("");
      fetchMy();
      setActiveTab("view");
    } catch (e) {
      alert("Error applying");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-indigo-600 mb-6 text-center">
          🎓 Student Dashboard
        </h2>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === "apply"
                ? "bg-indigo-600 text-white shadow"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            onClick={() => setActiveTab("apply")}
          >
            Apply for Gatepass
          </button>
          <button
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === "view"
                ? "bg-indigo-600 text-white shadow"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            onClick={() => setActiveTab("view")}
          >
            View Gatepass
          </button>
        </div>

        {/* Apply Section */}
        {activeTab === "apply" && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700">
              Apply Gatepass
            </h3>

            <textarea
              placeholder="Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Out Date & Time
              </label>
              <input
                type="datetime-local"
                value={outDate}
                onChange={(e) => setOutDate(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Expected In (optional)
              </label>
              <input
                type="datetime-local"
                value={inDate}
                onChange={(e) => setInDate(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <button
              onClick={apply}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg shadow-md hover:bg-indigo-700 transition"
            >
              Apply
            </button>
          </div>
        )}

        {/* View Section */}
        {activeTab === "view" && (
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              My Gatepasses
            </h3>

            {passes.length === 0 && (
              <p className="text-gray-500 text-sm">No gatepasses yet</p>
            )}

            <div className="space-y-4">
              {passes.map((p) => (
                <div
                  key={p._id}
                  className="border rounded-xl p-4 shadow-sm bg-gray-50 hover:bg-gray-100 transition"
                >
                  <p className="text-sm">
                    <strong>Reason:</strong> {p.reason}
                  </p>
                  <p className="text-sm">
                    <strong>Out:</strong> {new Date(p.outDate).toLocaleString()}
                  </p>
                  <p className="text-sm">
                    <strong>In:</strong>{" "}
                    {p.inDate ? new Date(p.inDate).toLocaleString() : "—"}
                  </p>
                  <p className="text-sm">
                    <strong>Status:</strong>{" "}
                    <span
                      className={`px-2 py-0.5 rounded text-white text-xs ${
                        p.status === "approved"
                          ? "bg-green-500"
                          : p.status === "rejected"
                          ? "bg-red-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {p.status}
                    </span>
                  </p>
                  {p.adminRemarks && (
                    <p className="text-sm">
                      <strong>Admin:</strong> {p.adminRemarks}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
