import React, { useState, useEffect } from 'react';
import { FaUserCircle, FaEnvelope, FaPhone, FaTrash, FaBan, FaCheckCircle, FaUserShield } from 'react-icons/fa';
import { adminDataService } from '../utils/adminDataService';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        setUsers(adminDataService.getUsers());
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Delete this user?')) {
            const updated = adminDataService.deleteUser(id);
            setUsers(updated);
        }
    };

    const handleToggleStatus = (id) => {
        const updated = adminDataService.toggleUserStatus(id);
        setUsers(updated);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">User Management</h1>
                    <p className="text-gray-400 text-sm">Manage access control and user registrations.</p>
                </div>
            </div>

            {/* Users List */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 border-b border-gray-50">
                                <th className="px-8 py-6">User</th>
                                <th className="px-8 py-6">Contact info</th>
                                <th className="px-8 py-6">Role</th>
                                <th className="px-8 py-6">Status</th>
                                <th className="px-8 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {users.map((user) => (
                                <tr key={user.id} className="group hover:bg-gray-50/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center space-x-4">
                                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${user.role === 'Admin' ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'}`}>
                                                {user.role === 'Admin' ? <FaUserShield size={20} /> : <FaUserCircle size={24} />}
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm tracking-tight">{user.name}</p>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none mt-1">ID: USR-{user.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="space-y-1">
                                            <div className="flex items-center space-x-2 text-xs text-gray-500 font-medium">
                                                <FaEnvelope className="text-[10px] opacity-40" />
                                                <span>{user.email}</span>
                                            </div>
                                            <div className="flex items-center space-x-2 text-xs text-gray-500 font-medium">
                                                <FaPhone className="text-[10px] opacity-40" />
                                                <span>{user.phone}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border ${user.role === 'Admin' ? 'text-black bg-black/5 border-black/10' : 'text-gray-400 bg-gray-50 border-gray-100'}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`inline-flex items-center space-x-2 text-[9px] px-3 py-1.5 rounded-full font-bold uppercase tracking-widest border ${user.status === 'Active' ? 'text-green-500 bg-green-50 border-green-100' : 'text-red-500 bg-red-50 border-red-100'}`}>
                                            {user.status === 'Active' ? <FaCheckCircle size={8} /> : <FaBan size={8} />}
                                            <span>{user.status}</span>
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            {user.role !== 'Admin' && (
                                                <>
                                                    <button
                                                        onClick={() => handleToggleStatus(user.id)}
                                                        className={`p-3 rounded-xl transition-all ${user.status === 'Active' ? 'text-gray-300 hover:text-orange-500 hover:bg-orange-50' : 'text-orange-500 bg-orange-50'}`}
                                                        title={user.status === 'Active' ? 'Block User' : 'Unblock User'}
                                                    >
                                                        <FaBan size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(user.id)}
                                                        className="p-3 text-gray-300 hover:text-red-600 hover:bg-red-100 rounded-xl transition-all"
                                                        title="Delete User"
                                                    >
                                                        <FaTrash size={16} />
                                                    </button>
                                                </>
                                            )}
                                        </div>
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

export default AdminUsers;
