import React, { useState, useEffect } from 'react';
import { FaEye, FaSearch, FaTimes, FaCheckCircle, FaClock, FaBan } from 'react-icons/fa';
import { adminDataService } from '../utils/adminDataService';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');

    useEffect(() => {
        setOrders(adminDataService.getOrders());
    }, []);

    useEffect(() => {
        let result = orders;
        if (searchQuery) {
            result = result.filter(o =>
                o.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                o.id.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        if (activeFilter !== 'All') {
            result = result.filter(o => o.status === activeFilter);
        }
        setFilteredOrders(result);
    }, [orders, searchQuery, activeFilter]);

    const handleUpdateStatus = (id, newStatus) => {
        const updated = adminDataService.updateOrderStatus(id, newStatus);
        setOrders(updated);
        if (selectedOrder && selectedOrder.id === id) {
            setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'text-green-500 bg-green-50 border-green-100';
            case 'Pending': return 'text-orange-500 bg-orange-50 border-orange-100';
            case 'Processing': return 'text-blue-500 bg-blue-50 border-blue-100';
            case 'Cancelled': return 'text-red-500 bg-red-50 border-red-100';
            default: return 'text-gray-500 bg-gray-50 border-gray-100';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Completed': return <FaCheckCircle size={10} />;
            case 'Pending': return <FaClock size={10} />;
            case 'Cancelled': return <FaBan size={10} />;
            case 'Processing': return <FaClock className="animate-spin" size={10} />;
            default: return null;
        }
    };

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Orders Management</h1>
                    <p className="text-gray-400 text-sm">Review and manage your store's transactions.</p>
                </div>
            </div>

            {/* Content Table */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100/50 overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="relative w-full md:w-80">
                        <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search orders..."
                            className="w-full bg-gray-50 border-none rounded-2xl pl-14 pr-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm"
                        />
                    </div>
                    <div className="flex items-center space-x-3 overflow-x-auto pb-2 md:pb-0">
                        {['All', 'Pending', 'Processing', 'Completed', 'Cancelled'].map((f) => (
                            <button
                                key={f}
                                onClick={() => setActiveFilter(f)}
                                className={`px-5 py-2.5 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all ${activeFilter === f ? 'bg-black text-white' : 'bg-gray-50 text-gray-400 hover:text-black'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 border-b border-gray-50">
                                <th className="px-8 py-6">Order ID</th>
                                <th className="px-8 py-6">Customer</th>
                                <th className="px-8 py-6">Products</th>
                                <th className="px-8 py-6">Total</th>
                                <th className="px-8 py-6">Date</th>
                                <th className="px-8 py-6">Status</th>
                                <th className="px-8 py-6 text-right">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="group hover:bg-gray-50/30 transition-colors">
                                    <td className="px-8 py-6 font-bold text-sm tracking-tight">{order.id}</td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] font-bold">
                                                {order.customer.charAt(0)}
                                            </div>
                                            <span className="text-sm font-medium">{order.customer}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-xs text-gray-400 font-medium max-w-[200px] truncate">{order.products}</td>
                                    <td className="px-8 py-6 text-sm font-bold">{order.total}</td>
                                    <td className="px-8 py-6 text-xs text-gray-400 font-bold tracking-widest">{order.date}</td>
                                    <td className="px-8 py-6">
                                        <span className={`inline-flex items-center space-x-2 text-[9px] px-3 py-1.5 rounded-full font-bold uppercase tracking-widest border ${getStatusColor(order.status)}`}>
                                            {getStatusIcon(order.status)}
                                            <span>{order.status}</span>
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button
                                            onClick={() => setSelectedOrder(order)}
                                            className="p-3 text-gray-400 hover:text-black hover:bg-gray-50 rounded-xl transition-all"
                                        >
                                            <FaEye size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Order Detail Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden relative border border-gray-100">
                        <button onClick={() => setSelectedOrder(null)} className="absolute top-8 right-8 text-gray-400 hover:text-black transition-colors z-10">
                            <FaTimes size={24} />
                        </button>

                        <div className="p-12">
                            <h2 className="text-3xl font-bold tracking-tight mb-8">Order Details {selectedOrder.id}</h2>

                            <div className="grid grid-cols-2 gap-12 mb-12">
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 mb-2">Customer Info</p>
                                        <p className="text-sm font-bold tracking-tight">{selectedOrder.customer}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 mb-2">Status</p>
                                        <select
                                            value={selectedOrder.status}
                                            onChange={(e) => handleUpdateStatus(selectedOrder.id, e.target.value)}
                                            className="w-full bg-gray-50 border-none rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-widest"
                                        >
                                            {['Pending', 'Processing', 'Completed', 'Cancelled'].map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 mb-2">Payment Details</p>
                                        <p className="text-sm font-bold tracking-tight">{selectedOrder.payment}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 mb-2">Order Date</p>
                                        <p className="text-sm font-bold tracking-tight">{selectedOrder.date}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-3xl p-8 mb-12">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-sm font-bold tracking-tight">{selectedOrder.products}</span>
                                    <span className="text-sm font-bold">{selectedOrder.total}</span>
                                </div>
                                <div className="h-[1px] bg-gray-200 w-full mb-6"></div>
                                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-gray-400">
                                    <span>Total Amount</span>
                                    <span className="text-black text-xl tracking-tight">{selectedOrder.total}</span>
                                </div>
                            </div>

                            <div className="flex space-x-4">
                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="flex-grow py-5 bg-black text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-2xl hover:bg-zinc-800 transition-all shadow-xl shadow-black/10"
                                >
                                    Close Window
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
