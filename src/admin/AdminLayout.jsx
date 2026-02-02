import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
    FaChartPie, FaBox, FaList, FaShoppingCart, FaUsers,
    FaChartBar, FaCog, FaSignOutAlt, FaBell, FaSearch,
    FaBars, FaTimes, FaUserCircle
} from 'react-icons/fa';

import { adminDataService } from '../utils/adminDataService';

const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const navigate = useNavigate();

    const orders = adminDataService.getOrders();
    const pendingOrdersCount = orders.filter(o => o.status === 'Pending').length;

    const menuItems = [
        { name: 'Dashboard', icon: FaChartPie, path: '/admin' },
        { name: 'Products', icon: FaBox, path: '/admin/products' },
        { name: 'Categories', icon: FaList, path: '/admin/categories' },
        { name: 'Orders', icon: FaShoppingCart, path: '/admin/orders', badge: pendingOrdersCount },
        { name: 'Users', icon: FaUsers, path: '/admin/users' },
    ];

    const handleLogout = () => {
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-[#F4F7FE] flex text-slate-800 font-sans overflow-x-hidden">
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl transition-all duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}
            >
                <div className="flex flex-col h-full">
                    {/* Brand */}
                    <div className="p-8 flex items-center justify-between border-b border-gray-50">
                        <img src="/logo.png" alt="AVALON" className="h-8 w-auto object-contain" />
                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className="lg:hidden text-gray-400 p-2 hover:bg-gray-50 rounded-lg"
                        >
                            <FaTimes size={20} />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-grow p-6 space-y-2 overflow-y-auto">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.path === '/admin'}
                                className={({ isActive }) => `flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all duration-300 group ${isActive ? 'bg-black text-white shadow-lg' : 'hover:bg-gray-50 text-gray-500'}`}
                            >
                                <item.icon className="text-lg" />
                                <span className="font-medium tracking-wide uppercase text-xs">{item.name}</span>
                                {item.badge > 0 && (
                                    <span className="ml-auto bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                                        {item.badge}
                                    </span>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Logout */}
                    <div className="p-6 border-t border-gray-50">
                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-4 px-6 py-4 w-full rounded-2xl text-red-500 hover:bg-red-50 transition-all font-medium uppercase text-xs tracking-widest"
                        >
                            <FaSignOutAlt />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-grow flex flex-col min-w-0 h-screen overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40 shrink-0">
                    <div className="flex items-center space-x-6">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className={`p-2 hover:bg-gray-100 rounded-lg transition-all ${isSidebarOpen ? 'lg:hidden' : ''}`}
                        >
                            <FaBars />
                        </button>
                        <div className="relative hidden md:block">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search everything..."
                                className="pl-12 pr-6 py-2 bg-gray-50 border-none rounded-xl w-64 focus:ring-2 focus:ring-black/5 transition-all outline-none text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <button className="relative p-3 text-gray-500 hover:bg-gray-50 rounded-xl transition-all">
                            <FaBell />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="h-8 w-[1px] bg-gray-100"></div>
                        <div className="flex items-center space-x-4 group cursor-pointer">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold tracking-tight text-black">Admin Avalon</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Super Admin</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center text-white shadow-lg overflow-hidden transition-transform group-hover:scale-105">
                                <FaUserCircle size={24} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="p-8 flex-grow overflow-y-auto bg-[#F4F7FE]">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
