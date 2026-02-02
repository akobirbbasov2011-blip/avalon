import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';
import { FaBox, FaShoppingCart, FaUsers, FaArrowUp, FaArrowDown, FaCoins } from 'react-icons/fa';

import { adminDataService } from '../utils/adminDataService';

const Dashboard = () => {
    const products = adminDataService.getProducts();
    const orders = adminDataService.getOrders();
    const users = adminDataService.getUsers();
    const categories = adminDataService.getCategories();

    const data = [
        { name: 'Mon', sales: 4000, orders: 24 },
        { name: 'Tue', sales: 3000, orders: 18 },
        { name: 'Wed', sales: 2000, orders: 12 },
        { name: 'Thu', sales: 2780, orders: 20 },
        { name: 'Fri', sales: 1890, orders: 30 },
        { name: 'Sat', sales: 2390, orders: 25 },
        { name: 'Sun', sales: 3490, orders: 28 },
    ];

    const stats = [
        { title: 'Total Revenue', value: '$128,430', icon: FaCoins, color: 'text-blue-500', bg: 'bg-blue-50', trend: '+12.5%', isUp: true },
        { title: 'Total Products', value: products.length.toString(), icon: FaBox, color: 'text-purple-500', bg: 'bg-purple-50', trend: '+4.2%', isUp: true },
        { title: 'Total Orders', value: orders.length.toString(), icon: FaShoppingCart, color: 'text-orange-500', bg: 'bg-orange-50', trend: '-2.4%', isUp: false },
        { title: 'Total Users', value: users.length.toString(), icon: FaUsers, color: 'text-green-500', bg: 'bg-green-50', trend: '+18.7%', isUp: true },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back, Admin</h1>
                <p className="text-gray-400 text-sm">Here's what's happening with AVALON today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => (
                    <div key={stat.title} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100/50 hover:shadow-xl transition-all duration-300 group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} transition-transform group-hover:scale-110`}>
                                <stat.icon size={20} />
                            </div>
                            <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${stat.isUp ? 'text-green-500 bg-green-50' : 'text-red-500 bg-red-50'}`}>
                                {stat.isUp ? <FaArrowUp className="mr-1" /> : <FaArrowDown className="mr-1" />}
                                {stat.trend}
                            </span>
                        </div>
                        <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.title}</h3>
                        <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Revenue Chart */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100/50">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold tracking-tight">Revenue Overview</h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Weekly reports</p>
                        </div>
                        <div className="flex space-x-2">
                            <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-black text-white rounded-lg">Sales</button>
                            <button className="px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:bg-gray-50 rounded-lg">Profit</button>
                        </div>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#000" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#000" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#000" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Orders Chart */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100/50">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold tracking-tight">Order Activity</h3>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Transaction volume</p>
                        </div>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} />
                                <Tooltip
                                    cursor={{ fill: '#f8f8f8' }}
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                                />
                                <Bar dataKey="orders" fill="#000" radius={[4, 4, 0, 0]} barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Bottom Row - Popular Products & Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100/50">
                    <h3 className="text-lg font-bold tracking-tight mb-8">Recent Orders</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 border-b border-gray-50">
                                    <th className="pb-4">Order ID</th>
                                    <th className="pb-4">Customer</th>
                                    <th className="pb-4">Amount</th>
                                    <th className="pb-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {orders.slice(0, 5).map((order) => {
                                    const statusColors = {
                                        'Completed': 'text-green-500 bg-green-50',
                                        'Pending': 'text-orange-500 bg-orange-50',
                                        'Processing': 'text-blue-500 bg-blue-50',
                                        'Cancelled': 'text-red-500 bg-red-50'
                                    };
                                    return (
                                        <tr key={order.id} className="group hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 font-bold text-sm tracking-tight">{order.id}</td>
                                            <td className="py-4 text-sm font-medium">{order.customer}</td>
                                            <td className="py-4 text-sm font-bold">{order.total}</td>
                                            <td className="py-4">
                                                <span className={`text-[10px] px-3 py-1.5 rounded-full font-bold uppercase tracking-widest ${statusColors[order.status] || 'bg-gray-50'}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100/50">
                    <h3 className="text-lg font-bold tracking-tight mb-8">Categories Share</h3>
                    <div className="space-y-6">
                        {categories.slice(0, 4).map((cat, idx) => {
                            const colors = ['bg-black', 'bg-gray-400', 'bg-gray-200', 'bg-gray-100'];
                            const share = Math.round((products.filter(p => p.category === cat.name).length / products.length) * 100) || 0;
                            return (
                                <div key={cat.name} className="space-y-2">
                                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                                        <span>{cat.name}</span>
                                        <span>{share}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                                        <div className={`h-full ${colors[idx % 4]} rounded-full`} style={{ width: `${share}%` }}></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
