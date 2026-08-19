import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Users, Search, Trash2, Download, CheckCircle2, UserCheck, AlertTriangle, Key } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { allUsers, user, deleteUserByAdmin } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [methodFilter, setMethodFilter] = useState<string>('all');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredUsers = allUsers.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()) || (u.phone && u.phone.includes(searchTerm));
    if (!matchesSearch) return false;
    if (methodFilter !== 'all' && u.authMethod !== methodFilter) return false;
    return true;
  });

  const totalCount = allUsers.length;
  const emailCount = allUsers.filter(u => u.authMethod === 'Email').length;
  const googleCount = allUsers.filter(u => u.authMethod === 'Google').length;
  const whatsAppCount = allUsers.filter(u => u.authMethod === 'WhatsApp').length;

  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Country', 'Auth Method', 'Role', 'Joined Date'];
    const rows = allUsers.map(u => [
      u.id,
      `"${u.name}"`,
      u.email,
      u.phone || '',
      `"${u.country || ''}"`,
      u.authMethod,
      u.role,
      u.joinedDate,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sendmoney2india_users_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-400 text-xs font-bold shadow-sm mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Super Admin Command Portal</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">
            User Database & Auth Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Real-time view of all user sign-ups, login methods (Email, Google, WhatsApp), and stored account sessions.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] cursor-pointer shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Users CSV</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Registered Users</div>
          <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">{totalCount}</div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 font-semibold">100% Persisted in DB</div>
        </div>

        <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">Email Accounts</div>
          <div className="text-3xl font-black text-slate-900 dark:text-white mt-1">{emailCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Password Protected</div>
        </div>

        <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">Google OAuth Sign-Ins</div>
          <div className="text-3xl font-black text-blue-500 mt-1">{googleCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Google Profile Verified</div>
        </div>

        <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 p-5 rounded-3xl shadow-sm">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">WhatsApp OTP Sign-Ins</div>
          <div className="text-3xl font-black text-emerald-500 mt-1">{whatsAppCount}</div>
          <div className="text-[11px] text-slate-400 mt-1">Phone Number Verified</div>
        </div>
      </div>

      {/* Database Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-3xl shadow-sm">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl py-2.5 pl-10 pr-4 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Method Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {['all', 'Email', 'Google', 'WhatsApp'].map(method => (
            <button
              key={method}
              onClick={() => setMethodFilter(method)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                methodFilter === method
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {method === 'all' ? 'All Auth Methods' : method}
            </button>
          ))}
        </div>
      </div>

      {/* Users Database Table */}
      <div className="bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[850px]">
            <thead>
              <tr className="bg-slate-100 dark:bg-[#070d17] border-b border-slate-200 dark:border-slate-800 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-4 px-6">USER PROFILE</th>
                <th className="py-4 px-4">EMAIL / PHONE</th>
                <th className="py-4 px-4 text-center">AUTH METHOD</th>
                <th className="py-4 px-4">COUNTRY</th>
                <th className="py-4 px-4">JOINED DATE</th>
                <th className="py-4 px-4 text-center">ROLE</th>
                <th className="py-4 px-6 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
              {filteredUsers.map(u => (
                <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/60 transition-colors">
                  {/* USER PROFILE */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(u.name)}`}
                        alt={u.name}
                        className="w-10 h-10 rounded-full bg-emerald-500/10 border border-slate-200 dark:border-slate-700 shrink-0"
                      />
                      <div>
                        <div className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>{u.name}</span>
                          {u.role === 'admin' && (
                            <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-800">
                              Admin
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400">ID: {u.id}</div>
                      </div>
                    </div>
                  </td>

                  {/* EMAIL / PHONE */}
                  <td className="py-4 px-4">
                    <div className="font-bold text-slate-800 dark:text-slate-200">{u.email}</div>
                    {u.phone && <div className="text-[11px] text-emerald-600 dark:text-emerald-400">{u.phone}</div>}
                  </td>

                  {/* AUTH METHOD */}
                  <td className="py-4 px-4 text-center">
                    {u.authMethod === 'Google' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-extrabold text-xs border border-blue-300 dark:border-blue-800">
                        <span>G</span> Google
                      </span>
                    )}
                    {u.authMethod === 'WhatsApp' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-extrabold text-xs border border-emerald-300 dark:border-emerald-800">
                        <span>💬</span> WhatsApp
                      </span>
                    )}
                    {u.authMethod === 'Email' && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-extrabold text-xs border border-slate-300 dark:border-slate-700">
                        <span>✉️</span> Email
                      </span>
                    )}
                  </td>

                  {/* COUNTRY */}
                  <td className="py-4 px-4 font-semibold text-slate-700 dark:text-slate-300">
                    {u.country || 'United States (USD)'}
                  </td>

                  {/* JOINED DATE */}
                  <td className="py-4 px-4 text-slate-500 dark:text-slate-400 font-medium">
                    {u.joinedDate}
                  </td>

                  {/* ROLE */}
                  <td className="py-4 px-4 text-center font-bold text-slate-800 dark:text-slate-200 uppercase text-[11px]">
                    {u.role}
                  </td>

                  {/* ACTION */}
                  <td className="py-4 px-6 text-right">
                    {u.role !== 'admin' ? (
                      deleteConfirmId === u.id ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              deleteUserByAdmin(u.id);
                              setDeleteConfirmId(null);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold text-[11px]"
                          >
                            Confirm Delete
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="px-2 py-1 text-slate-400 hover:text-slate-200"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirmId(u.id)}
                          className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition-colors"
                          title="Delete User Record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )
                    ) : (
                      <span className="text-[10px] text-slate-400 font-semibold">Protected Admin</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
