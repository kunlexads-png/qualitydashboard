
import React, { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { authService } from '../services/authService';
import { Trash2, UserPlus, Shield, CheckCircle2, X } from 'lucide-react';

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>(authService.getAllUsers());
  const [isAdding, setIsAdding] = useState(false);
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'QUALITY_OFFICER' as UserRole });

  const handleRemove = (id: string) => {
    if (confirm('Are you sure you want to remove this user?')) {
      authService.removeUser(id);
      setUsers(authService.getAllUsers());
    }
  };

  const handleAdd = () => {
    if (newUser.name && newUser.email) {
      authService.addUser(newUser.name, newUser.email, newUser.role);
      setUsers(authService.getAllUsers());
      setIsAdding(false);
      setNewUser({ name: '', email: '', role: 'QUALITY_OFFICER' });
    }
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-[#1A1A1A]">User Management</h2>
          <p className="text-sm text-gray-500 mt-1">Admin control panel for system access.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-[#4B0082] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#3a0066] transition flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" /> Add User
        </button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl border border-pink-200 shadow-sm animate-fade-in">
          <h3 className="font-bold text-gray-800 mb-4">Add New User</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input 
              type="text" 
              placeholder="Full Name"
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              value={newUser.name}
              onChange={e => setNewUser({...newUser, name: e.target.value})}
            />
            <input 
              type="email" 
              placeholder="Email Address"
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              value={newUser.email}
              onChange={e => setNewUser({...newUser, email: e.target.value})}
            />
            <select 
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              value={newUser.role}
              onChange={e => setNewUser({...newUser, role: e.target.value as UserRole})}
            >
              <option value="QUALITY_OFFICER">Quality Officer</option>
              <option value="MANAGER">Manager</option>
              <option value="ADMIN">Admin</option>
            </select>
            <div className="flex gap-2">
              <button 
                onClick={handleAdd}
                className="flex-1 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"
              >
                Save
              </button>
              <button 
                onClick={() => setIsAdding(false)}
                className="px-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-pink-100 text-[#4B0082] flex items-center justify-center font-bold text-xs">
                      {user.avatar}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
                    user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                    user.role === 'MANAGER' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                    'bg-green-100 text-green-700 border-green-200'
                  }`}>
                    {user.role === 'ADMIN' && <Shield className="w-3 h-3" />}
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-green-600 font-medium text-xs">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Active
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleRemove(user.id)}
                    className="text-gray-400 hover:text-red-600 transition p-2"
                    title="Remove User"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
