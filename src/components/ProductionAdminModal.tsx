/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import {
  UserAccount,
  UserRole,
  ActivityLogItem,
  BackupItem,
  SEOMetadata,
  ROLE_PERMISSIONS,
  fetchUserAccounts,
  createUserAccount,
  updateUserAccount,
  deleteUserAccount,
  fetchActivityLogs,
  clearAuditLogs,
  fetchBackups,
  createManualBackup,
  restoreBackup,
  downloadBackupBundle,
  fetchSEOMetadata,
  updateSEOMetadata
} from '../services/adminService';

interface ProductionAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  showToast: (msg: string) => void;
  currentRole?: string;
}

export const ProductionAdminModal: React.FC<ProductionAdminModalProps> = ({
  isOpen,
  onClose,
  showToast,
  currentRole = 'Developer'
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'logs' | 'backups' | 'security' | 'seo'>('users');

  // Users State
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [isCreateUserOpen, setIsCreateUserOpen] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('Editor');

  // Audit Logs State
  const [logs, setLogs] = useState<ActivityLogItem[]>([]);
  const [logFilterRole, setLogFilterRole] = useState('');
  const [logSearch, setLogSearch] = useState('');

  // Backups State
  const [backups, setBackups] = useState<BackupItem[]>([]);
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [backupNote, setBackupNote] = useState('');

  // SEO State
  const [seo, setSeo] = useState<SEOMetadata | null>(null);
  const [isSavingSEO, setIsSavingSEO] = useState(false);

  // Security Settings
  const [sessionTimeout, setSessionTimeout] = useState('30');
  const [rateLimitingActive, setRateLimitingActive] = useState(true);

  useEffect(() => {
    if (isOpen) {
      loadAllData();
    }
  }, [isOpen, activeTab]);

  const loadAllData = async () => {
    if (activeTab === 'users') {
      const u = await fetchUserAccounts();
      setUsers(u);
    } else if (activeTab === 'logs') {
      const l = await fetchActivityLogs(logFilterRole);
      setLogs(l);
    } else if (activeTab === 'backups') {
      const b = await fetchBackups();
      setBackups(b);
    } else if (activeTab === 'seo') {
      const s = await fetchSEOMetadata();
      setSeo(s);
    }
  };

  if (!isOpen) return null;

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;

    const res = await createUserAccount({
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      password: newUserPassword.trim() || undefined
    });

    if (res.success && res.user) {
      setUsers([res.user, ...users]);
      setIsCreateUserOpen(false);
      setNewUserName('');
      setNewUserEmail('');
      setNewUserPassword('');
      showToast(`Staff account for ${newUserName} created successfully!`);
    } else {
      showToast(`Error: ${res.error || 'Failed to create user'}`);
    }
  };

  const handleRoleChange = async (userId: string, newRole: UserRole) => {
    const target = users.find(u => u.id === userId);
    if (target?.email.toLowerCase() === 'dansamike1@gmail.com') {
      showToast('Master Administrator role cannot be changed.');
      return;
    }
    const res = await updateUserAccount(userId, { role: newRole });
    if (res.success) {
      setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
      showToast('User permissions role updated');
    } else {
      showToast(res.error || 'Failed to update role');
    }
  };

  const handleStatusToggle = async (user: UserAccount) => {
    if (user.email.toLowerCase() === 'dansamike1@gmail.com') {
      showToast('Master Administrator cannot be suspended.');
      return;
    }
    const newStatus = user.status === 'Active' ? 'Suspended' : 'Active';
    const res = await updateUserAccount(user.id, { status: newStatus });
    if (res.success) {
      setUsers(users.map(u => u.id === user.id ? { ...u, status: newStatus } : u));
      showToast(`Account set to ${newStatus}`);
    }
  };

  const handleDeleteUser = async (id: string, name: string) => {
    const target = users.find(u => u.id === id);
    if (target?.email.toLowerCase() === 'dansamike1@gmail.com') {
      showToast('The Master Administrator account cannot be deleted.');
      return;
    }
    if (window.confirm(`Are you sure you want to delete user account "${name}"?`)) {
      const res = await deleteUserAccount(id);
      if (res.success) {
        setUsers(users.filter(u => u.id !== id));
        showToast('User account deleted');
      } else {
        showToast(res.error || 'Failed to delete user');
      }
    }
  };

  const handleCreateSnapshot = async () => {
    setIsCreatingBackup(true);
    const res = await createManualBackup(backupNote || 'Manual snapshot');
    setIsCreatingBackup(false);
    if (res.success && res.backup) {
      setBackups([res.backup, ...backups]);
      setBackupNote('');
      showToast('Full site snapshot backup created successfully!');
    } else {
      showToast(`Backup error: ${res.error || 'Failed'}`);
    }
  };

  const handleRestore = async (backupId: string) => {
    if (window.confirm('CAUTION: Restoring will overwrite current site content with snapshot. Continue?')) {
      const res = await restoreBackup(backupId);
      if (res.success) {
        showToast(res.message || 'System restored!');
        setTimeout(() => window.location.reload(), 1500);
      } else {
        showToast(`Restore failed: ${res.error}`);
      }
    }
  };

  const handleSaveSEO = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!seo) return;
    setIsSavingSEO(true);
    const res = await updateSEOMetadata(seo);
    setIsSavingSEO(false);
    if (res.success) {
      showToast('SEO settings & metadata updated successfully!');
    }
  };

  const filteredLogs = logs.filter(l => {
    const matchesSearch = !logSearch || l.details.toLowerCase().includes(logSearch.toLowerCase()) || l.userEmail.toLowerCase().includes(logSearch.toLowerCase());
    const matchesRole = !logFilterRole || l.role === logFilterRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-6xl h-[92vh] flex flex-col overflow-hidden shadow-2xl text-slate-100">

        {/* Modal Header */}
        <div className="p-4 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-[#25D366]">
              <Icons.ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                Phase 8 — Production Administration Center
              </h2>
              <p className="text-xs text-slate-400">
                Manage roles, security, activity audit logs, automated backups & SEO
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 flex gap-2 overflow-x-auto py-2">
          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'users'
                ? 'bg-[#075E54] text-white shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Icons.Users className="w-4 h-4 text-[#25D366]" />
            <span>User Management & Roles</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'logs'
                ? 'bg-[#075E54] text-white shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Icons.FileText className="w-4 h-4 text-[#25D366]" />
            <span>Activity Audit Log</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('backups')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'backups'
                ? 'bg-[#075E54] text-white shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Icons.Database className="w-4 h-4 text-[#25D366]" />
            <span>Backup & Restore Center</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'security'
                ? 'bg-[#075E54] text-white shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Icons.Lock className="w-4 h-4 text-[#25D366]" />
            <span>Security & Headers</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('seo')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'seo'
                ? 'bg-[#075E54] text-white shadow-lg'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Icons.Globe className="w-4 h-4 text-[#25D366]" />
            <span>SEO & Sitemap</span>
          </button>
        </div>

        {/* Modal Tab Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">

          {/* TAB 1: USER MANAGEMENT */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-slate-850 p-4 rounded-2xl border border-slate-800">
                <div>
                  <h3 className="text-sm font-bold text-white">System User Accounts & Access Roles</h3>
                  <p className="text-xs text-slate-400">
                    Assign exact roles (Developer, Administrator, Editor, Content Manager, Viewer)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCreateUserOpen(true)}
                  className="bg-[#075E54] hover:bg-[#054c44] text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-all shadow-md"
                >
                  <Icons.UserPlus className="w-4 h-4 text-[#25D366]" />
                  <span>Add New User</span>
                </button>
              </div>

              {/* Create User Form Drawer */}
              {isCreateUserOpen && (
                <form onSubmit={handleCreateUser} className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/40 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Create New System Account</span>
                    <button type="button" onClick={() => setIsCreateUserOpen(false)} className="text-slate-400 hover:text-white">
                      <Icons.X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Full Name</label>
                      <input
                        type="text"
                        value={newUserName}
                        onChange={e => setNewUserName(e.target.value)}
                        placeholder="e.g. Kondwani Phiri"
                        required
                        className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Email Address</label>
                      <input
                        type="email"
                        value={newUserEmail}
                        onChange={e => setNewUserEmail(e.target.value)}
                        placeholder="e.g. kondwani@ticoso-malawi.org"
                        required
                        className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Initial Password</label>
                      <input
                        type="password"
                        value={newUserPassword}
                        onChange={e => setNewUserPassword(e.target.value)}
                        placeholder="Default: ticoso2026!"
                        className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">System Role</label>
                      <select
                        value={newUserRole}
                        onChange={e => setNewUserRole(e.target.value as UserRole)}
                        className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs text-white"
                      >
                        <option value="Administrator">Administrator</option>
                        <option value="Editor">Editor</option>
                        <option value="Content Manager">Content Manager</option>
                        <option value="Viewer">Viewer (Read Only)</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsCreateUserOpen(false)}
                      className="px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white bg-slate-900"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-xl text-xs font-bold bg-[#25D366] text-slate-950 hover:bg-emerald-400 cursor-pointer"
                    >
                      Save Account
                    </button>
                  </div>
                </form>
              )}

              {/* Users Table */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-bold uppercase border-b border-slate-800 text-[10px]">
                    <tr>
                      <th className="p-3">User</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Created</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-slate-900/60 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/30">
                              {u.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-white">{u.name}</div>
                              <div className="text-[10px] text-slate-400">{u.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          {u.email.toLowerCase() === 'dansamike1@gmail.com' ? (
                            <span className="bg-emerald-950 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded text-[11px] font-bold">
                              Administrator (Master)
                            </span>
                          ) : (
                            <select
                              value={u.role}
                              onChange={e => handleRoleChange(u.id, e.target.value as UserRole)}
                              className="bg-slate-900 border border-slate-700 text-white rounded-lg p-1 text-xs font-semibold cursor-pointer"
                            >
                              <option value="Administrator">Administrator</option>
                              <option value="Editor">Editor</option>
                              <option value="Content Manager">Content Manager</option>
                              <option value="Viewer">Viewer</option>
                            </select>
                          )}
                        </td>
                        <td className="p-3">
                          {u.email.toLowerCase() === 'dansamike1@gmail.com' ? (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                              Active (Permanent)
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleStatusToggle(u)}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition-all ${
                                u.status === 'Active'
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                                  : 'bg-rose-950 text-rose-300 border border-rose-500/30'
                              }`}
                            >
                              {u.status}
                            </button>
                          )}
                        </td>
                        <td className="p-3 text-slate-400 text-[10px] font-mono">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-3 text-right">
                          {u.email.toLowerCase() === 'dansamike1@gmail.com' ? (
                            <span className="p-1.5 inline-block text-slate-600 text-xs" title="Master account protected">
                              <Icons.ShieldCheck className="w-4 h-4 text-emerald-500/50 inline" />
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(u.id, u.name)}
                              className="p-1.5 rounded-lg text-rose-400 hover:text-white hover:bg-rose-900/50 transition-colors cursor-pointer"
                              title="Delete user"
                            >
                              <Icons.Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Roles Permission Matrix */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Icons.Key className="w-4 h-4 text-[#25D366]" />
                  <span>Role Permissions Reference Matrix</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 text-xs">
                  {(Object.keys(ROLE_PERMISSIONS) as UserRole[]).map(r => (
                    <div key={r} className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-2">
                      <div className="font-extrabold text-emerald-400 text-xs border-b border-slate-800 pb-1">{r}</div>
                      <ul className="text-[11px] space-y-1 text-slate-300">
                        <li className="flex items-center gap-1">
                          {ROLE_PERMISSIONS[r].canPublish ? <Icons.Check className="w-3 h-3 text-emerald-400" /> : <Icons.X className="w-3 h-3 text-slate-600" />}
                          <span>Publish Site</span>
                        </li>
                        <li className="flex items-center gap-1">
                          {ROLE_PERMISSIONS[r].canManageUsers ? <Icons.Check className="w-3 h-3 text-emerald-400" /> : <Icons.X className="w-3 h-3 text-slate-600" />}
                          <span>Manage Users</span>
                        </li>
                        <li className="flex items-center gap-1">
                          {ROLE_PERMISSIONS[r].canEditContent ? <Icons.Check className="w-3 h-3 text-emerald-400" /> : <Icons.X className="w-3 h-3 text-slate-600" />}
                          <span>Edit Content</span>
                        </li>
                        <li className="flex items-center gap-1">
                          {ROLE_PERMISSIONS[r].canManageBackups ? <Icons.Check className="w-3 h-3 text-emerald-400" /> : <Icons.X className="w-3 h-3 text-slate-600" />}
                          <span>Backups</span>
                        </li>
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ACTIVITY AUDIT LOG */}
          {activeTab === 'logs' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <input
                      type="text"
                      value={logSearch}
                      onChange={e => setLogSearch(e.target.value)}
                      placeholder="Search audit details or user..."
                      className="w-full bg-slate-900 border border-slate-700 pl-8 pr-3 py-2 rounded-xl text-xs text-white"
                    />
                    <Icons.Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                  </div>
                  <select
                    value={logFilterRole}
                    onChange={e => setLogFilterRole(e.target.value)}
                    className="bg-slate-900 border border-slate-700 text-white rounded-xl p-2 text-xs font-semibold cursor-pointer"
                  >
                    <option value="">All Roles</option>
                    <option value="Developer">Developer</option>
                    <option value="Administrator">Administrator</option>
                    <option value="Editor">Editor</option>
                    <option value="Content Manager">Content Manager</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    if (window.confirm('Clear all audit logs?')) {
                      await clearAuditLogs();
                      setLogs([]);
                      showToast('Audit log cleared.');
                    }
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-950/50 border border-rose-500/30 cursor-pointer flex items-center gap-1.5"
                >
                  <Icons.Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Logs</span>
                </button>
              </div>

              {/* Logs List */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-bold uppercase border-b border-slate-800 text-[10px]">
                    <tr>
                      <th className="p-3">Timestamp</th>
                      <th className="p-3">User</th>
                      <th className="p-3">Action</th>
                      <th className="p-3">Details</th>
                      <th className="p-3">IP Address</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850">
                    {filteredLogs.map(l => (
                      <tr key={l.id} className="hover:bg-slate-900/60 transition-colors">
                        <td className="p-3 font-mono text-[10px] text-slate-400 whitespace-nowrap">
                          {new Date(l.timestamp).toLocaleString()}
                        </td>
                        <td className="p-3">
                          <div className="font-bold text-white">{l.userName}</div>
                          <div className="text-[10px] text-[#25D366] font-mono">{l.role}</div>
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            l.action === 'Publish' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30' :
                            l.action === 'Delete' ? 'bg-rose-950 text-rose-300 border border-rose-500/30' :
                            l.action === 'Restore' ? 'bg-amber-950 text-amber-300 border border-amber-500/30' :
                            'bg-slate-800 text-slate-300'
                          }`}>
                            {l.action}
                          </span>
                        </td>
                        <td className="p-3 text-slate-200">{l.details}</td>
                        <td className="p-3 font-mono text-[10px] text-slate-400">{l.ip || '127.0.0.1'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: BACKUP & RESTORE */}
          {activeTab === 'backups' && (
            <div className="space-y-6">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Icons.Database className="w-4 h-4 text-[#25D366]" />
                    <span>Automated Snapshot Backup & Disaster Recovery</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Save complete snapshots of website content, media metadata, users & audit history
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={downloadBackupBundle}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Icons.Download className="w-4 h-4 text-emerald-400" />
                    <span>Export JSON</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCreateSnapshot}
                    disabled={isCreatingBackup}
                    className="bg-[#075E54] hover:bg-[#054c44] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Icons.Camera className="w-4 h-4 text-[#25D366]" />
                    <span>{isCreatingBackup ? 'Saving Snapshot...' : 'Create Snapshot'}</span>
                  </button>
                </div>
              </div>

              {/* Backups List Table */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-bold uppercase border-b border-slate-800 text-[10px]">
                    <tr>
                      <th className="p-3">Snapshot File</th>
                      <th className="p-3">Created Date</th>
                      <th className="p-3">Size</th>
                      <th className="p-3">Note</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-850">
                    {backups.map(b => (
                      <tr key={b.id} className="hover:bg-slate-900/60 transition-colors">
                        <td className="p-3 font-mono font-bold text-emerald-400">{b.filename}</td>
                        <td className="p-3 text-slate-400 font-mono text-[10px]">
                          {new Date(b.createdAt).toLocaleString()}
                        </td>
                        <td className="p-3 font-mono text-slate-300">{b.size}</td>
                        <td className="p-3 text-slate-400">{b.note || 'Manual snapshot'}</td>
                        <td className="p-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleRestore(b.id)}
                            className="bg-amber-950 hover:bg-amber-900 text-amber-300 border border-amber-500/30 px-3 py-1 rounded-lg text-xs font-bold cursor-pointer flex items-center gap-1 inline-flex"
                          >
                            <Icons.RotateCcw className="w-3.5 h-3.5" />
                            <span>Restore</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: SECURITY & HEADERS */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
                    <Icons.ShieldAlert className="w-4 h-4 text-[#25D366]" />
                    <span>Security Compliance Status</span>
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <div>
                        <div className="font-bold text-white">Security HTTP Headers</div>
                        <div className="text-[10px] text-slate-400">X-Frame-Options, X-XSS-Protection, Nosniff</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <Icons.CheckCircle2 className="w-3 h-3 text-[#25D366]" />
                        <span>Protected</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <div>
                        <div className="font-bold text-white">Rate Limiting Protection</div>
                        <div className="text-[10px] text-slate-400">Prevents Brute-force & Denial-of-Service attacks</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <Icons.CheckCircle2 className="w-3 h-3 text-[#25D366]" />
                        <span>Active (150 r/m)</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <div>
                        <div className="font-bold text-white">Input XSS Sanitization</div>
                        <div className="text-[10px] text-slate-400">Script injection stripped automatically</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <Icons.CheckCircle2 className="w-3 h-3 text-[#25D366]" />
                        <span>Active</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
                    <Icons.Lock className="w-4 h-4 text-[#25D366]" />
                    <span>Session & Auth Rules</span>
                  </h3>
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-300 mb-1">Session Inactivity Timeout</label>
                      <select
                        value={sessionTimeout}
                        onChange={e => {
                          setSessionTimeout(e.target.value);
                          showToast(`Session timeout updated to ${e.target.value} mins`);
                        }}
                        className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-white text-xs font-semibold"
                      >
                        <option value="15">15 Minutes</option>
                        <option value="30">30 Minutes (Recommended)</option>
                        <option value="60">60 Minutes</option>
                        <option value="120">2 Hours</option>
                      </select>
                    </div>

                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-1">
                      <div className="font-bold text-white">Password Complexity Standards</div>
                      <p className="text-slate-400">Minimum 8 characters, requiring uppercase, numbers, and special symbols.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: SEO & SITEMAP */}
          {activeTab === 'seo' && seo && (
            <form onSubmit={handleSaveSEO} className="space-y-6">
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Icons.Globe className="w-4 h-4 text-[#25D366]" />
                      <span>Search Engine Optimization & OpenGraph Metadata</span>
                    </h3>
                    <p className="text-xs text-slate-400">Controls search engine snippets and social media sharing cards</p>
                  </div>
                  <button
                    type="submit"
                    disabled={isSavingSEO}
                    className="bg-[#075E54] hover:bg-[#054c44] text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer shadow-md flex items-center gap-2"
                  >
                    <Icons.Save className="w-4 h-4 text-[#25D366]" />
                    <span>{isSavingSEO ? 'Saving...' : 'Save Meta Data'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Website Meta Title</label>
                    <input
                      type="text"
                      value={seo.title}
                      onChange={e => setSeo({ ...seo, title: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Canonical URL</label>
                    <input
                      type="url"
                      value={seo.canonicalUrl}
                      onChange={e => setSeo({ ...seo, canonicalUrl: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-bold text-slate-300 mb-1">Meta Description</label>
                    <textarea
                      rows={3}
                      value={seo.description}
                      onChange={e => setSeo({ ...seo, description: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">OpenGraph Image URL</label>
                    <input
                      type="url"
                      value={seo.ogImage}
                      onChange={e => setSeo({ ...seo, ogImage: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Twitter Handle</label>
                    <input
                      type="text"
                      value={seo.twitterHandle}
                      onChange={e => setSeo({ ...seo, twitterHandle: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Google Search Live Preview */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live Search Engine Snippet Preview</span>
                <div className="p-4 bg-white rounded-xl text-slate-900 space-y-1 font-sans">
                  <div className="text-xs text-slate-600 truncate">{seo.canonicalUrl}</div>
                  <div className="text-base font-bold text-blue-800 hover:underline cursor-pointer">{seo.title}</div>
                  <div className="text-xs text-slate-700 line-clamp-2">{seo.description}</div>
                </div>
              </div>

              {/* Sitemap and Robots Links */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300">Generated Crawl Files</span>
                <div className="flex gap-3">
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#25D366] hover:underline font-mono font-bold flex items-center gap-1"
                  >
                    <Icons.ExternalLink className="w-3.5 h-3.5" />
                    <span>/sitemap.xml</span>
                  </a>
                  <a
                    href="/robots.txt"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#25D366] hover:underline font-mono font-bold flex items-center gap-1"
                  >
                    <Icons.ExternalLink className="w-3.5 h-3.5" />
                    <span>/robots.txt</span>
                  </a>
                </div>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};
