"use client";

import { useState, useEffect } from "react";
import { Trash2, Search, Download, Loader2, User } from "lucide-react";

export default function ManageAdmissions() {
  const [admissions, setAdmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchAdmissions();
  }, []);

  const fetchAdmissions = async () => {
    try {
      const res = await fetch('/api/admissions');
      const data = await res.json();
      if (data.admissions) {
        setAdmissions(data.admissions);
      }
    } catch (error) {
      console.error("Failed to fetch admissions", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this admission request?")) return;
    
    try {
      const res = await fetch(`/api/admissions?id=${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        setAdmissions(admissions.filter(a => a.id !== id));
      }
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  const filteredAdmissions = admissions.filter(a => {
    const student = (a.student_name || a.studentName || "").toLowerCase();
    const parent = (a.parent_name || a.parentName || "").toLowerCase();
    const phone = (a.phone_number || a.phone || "");
    const term = searchTerm.toLowerCase();
    
    return student.includes(term) || parent.includes(term) || phone.includes(term);
  });

  const exportCSV = () => {
    const headers = ["Student Name", "Parent Name", "Phone", "Email", "Class", "Date"];
    const csvContent = [
      headers.join(","),
      ...filteredAdmissions.map(a => {
        const student = a.student_name || a.studentName || "";
        const parent = a.parent_name || a.parentName || "";
        const phone = a.phone_number || a.phone || "";
        const email = a.email || "N/A";
        const grade = a.grade_applying_for || a.classApplying || "";
        const date = a.created_at || a.createdAt || "";
        return `"${student}","${parent}","${phone}","${email}","${grade}","${date}"`;
      })
    ].join("\n");
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `admissions_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <User className="text-primary-blue" />
            Admissions Management
          </h1>
          <p className="text-slate-500 mt-1">Review and manage student application forms.</p>
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-blue text-sm"
            />
          </div>
          <button 
            onClick={exportCSV}
            disabled={admissions.length === 0}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary-green hover:bg-primary-green-light text-white rounded-xl transition-all text-sm font-bold shadow-lg shadow-primary-green/20 disabled:opacity-50"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-20 text-center flex flex-col items-center">
            <Loader2 className="w-10 h-10 text-primary-blue animate-spin mb-4" />
            <p className="text-slate-500 font-medium">Loading applications...</p>
          </div>
        ) : filteredAdmissions.length === 0 ? (
          <div className="p-20 text-center">
            <p className="text-slate-500 font-medium">No admission requests found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-bold">Student Name</th>
                  <th className="px-6 py-4 font-bold">Parent Name</th>
                  <th className="px-6 py-4 font-bold">Contact</th>
                  <th className="px-6 py-4 font-bold">Class</th>
                  <th className="px-6 py-4 font-bold">Applied On</th>
                  <th className="px-6 py-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAdmissions.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5 font-bold text-slate-900">{req.student_name || req.studentName}</td>
                    <td className="px-6 py-5 text-slate-700">{req.parent_name || req.parentName}</td>
                    <td className="px-6 py-5">
                      <div className="text-sm font-medium text-slate-900">{req.phone_number || req.phone}</div>
                      <div className="text-xs text-slate-500">{req.email || "No email"}</div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="bg-primary-blue/10 text-primary-blue px-3 py-1 rounded-full text-xs font-bold uppercase">
                        {req.grade_applying_for || req.classApplying}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-500">
                      {new Date(req.created_at || req.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button 
                        onClick={() => handleDelete(req.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete application"
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
