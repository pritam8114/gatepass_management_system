import React, { useEffect, useState } from "react";
import API from "../Api";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [pending, setPending] = useState([]);
  const [form, setForm] = useState({
    name: "",
    studentId: "",
    password: "",
    department: "",
    address: "",
  });
  const [activeTab, setActiveTab] = useState("addStudent");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    if (!user || user.role !== "admin") return navigate("/login");
    fetchStudents();
    fetchPending();
  }, []);

  const fetchStudents = async () => {
    const res = await API.get("/admin/students");
    setStudents(res.data.students);
  };

  const fetchPending = async () => {
    const res = await API.get("/admin/gatepasses/pending");
    setPending(res.data.pending);
  };

  const createStudent = async () => {
    try {
      await API.post("/admin/students", form);
      setForm({
        name: "",
        studentId: "",
        password: "",
        department: "",
        address: "",
      });
      fetchStudents();
      alert("Student added successfully!");
    } catch (e) {
      alert(e.response?.data?.message || "Error");
    }
  };

  const decide = async (id, action) => {
    try {
      await API.post(`/admin/gatepasses/${id}/decide`, { action });
      fetchPending();
    } catch (e) {
      alert("Error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-indigo-600 mb-6 text-center">
          🛠️ Admin Dashboard
        </h2>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === "addStudent"
                ? "bg-indigo-600 text-white shadow"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            onClick={() => setActiveTab("addStudent")}
          >
            ➕ Add Student
          </button>
          <button
            className={`px-4 py-2 rounded-lg font-medium transition ${
              activeTab === "viewRequests"
                ? "bg-indigo-600 text-white shadow"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
            onClick={() => setActiveTab("viewRequests")}
          >
            📋 View Gatepass Requests
          </button>
        </div>

        {/* Add Student Section */}
        {activeTab === "addStudent" && (
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Create Student
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
              />
              <input
                placeholder="Student ID"
                value={form.studentId}
                onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
              />
              <input
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
              />
              <input
                placeholder="Department"
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
                className="w-full border rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-500"
              />
              <input
                placeholder="Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-500 md:col-span-2"
              />
            </div>

            <button
              className="w-full md:w-auto bg-indigo-600 text-white px-6 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition"
              onClick={createStudent}
            >
              Create
            </button>

            {/* Students Table */}
            <h3 className="text-lg font-semibold text-gray-700 mt-8 mb-4">
              Students List
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm">
                <thead className="bg-indigo-600 text-white">
                  <tr>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Student ID</th>
                    <th className="px-4 py-2 text-left">Department</th>
                    <th className="px-4 py-2 text-left">Address</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, idx) => (
                    <tr
                      key={s._id}
                      className={`${
                        idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                      } hover:bg-gray-100`}
                    >
                      <td className="px-4 py-2">{s.name}</td>
                      <td className="px-4 py-2">{s.studentId}</td>
                      <td className="px-4 py-2">{s.department}</td>
                      <td className="px-4 py-2">{s.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* View Requests Section */}
        {activeTab === "viewRequests" && (
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Pending Gatepasses
            </h3>
            {pending.length === 0 && (
              <p className="text-gray-500 text-sm">No pending requests</p>
            )}

            <div className="space-y-4">
              {pending.map((p) => (
                <div
                  key={p._id}
                  className="border rounded-xl p-4 shadow-sm bg-gray-50 hover:bg-gray-100 transition"
                >
                  <p className="font-semibold text-gray-800">
                    {p.student.name} ({p.student.studentId})
                  </p>
                  <p className="text-sm text-gray-700">Reason: {p.reason}</p>
                  <p className="text-sm text-gray-700">
                    Out: {new Date(p.outDate).toLocaleString()}
                  </p>
                  <p className="text-sm">
                    Status:{" "}
                    <span className="px-2 py-0.5 rounded text-white text-xs bg-yellow-500">
                      {p.status}
                    </span>
                  </p>

                  <div className="flex gap-2 mt-3">
                    <button
                      className="bg-green-500 text-white px-4 py-1 rounded-lg shadow hover:bg-green-600 transition"
                      onClick={() => decide(p._id, "approve")}
                    >
                      Approve
                    </button>
                    <button
                      className="bg-red-500 text-white px-4 py-1 rounded-lg shadow hover:bg-red-600 transition"
                      onClick={() => decide(p._id, "reject")}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
