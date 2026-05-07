"use client";

import { Settings, KeyRound, Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Settings className="text-primary-blue" />
          System Settings
        </h1>
        <p className="text-slate-500 mt-1">Manage admin access and website configurations.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
          <KeyRound className="text-slate-500" size={20} />
          <h2 className="font-semibold text-slate-800">Change Admin Credentials</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Current Username</label>
              <input 
                type="text" 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue outline-none text-slate-900"
                defaultValue="admin"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">New Username</label>
              <input 
                type="text" 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue outline-none text-slate-900"
                placeholder="Enter new username"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">New Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue outline-none text-slate-900"
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Confirm New Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue outline-none text-slate-900"
                placeholder="Confirm new password"
              />
            </div>
          </div>
          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button className="flex items-center gap-2 bg-primary-blue hover:bg-primary-blue-light text-white px-6 py-2 rounded-lg font-medium transition-colors">
              <Save size={18} />
              Update Credentials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
