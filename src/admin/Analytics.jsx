import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';

const AdminAnalytics = () => {
    const salesData = [
        { date: '2026-01-22', sales: 4200 },
        { date: '2026-01-23', sales: 5100 },
        { date: '2026-01-24', sales: 3800 },
        { date: '2026-01-25', sales: 6200 },
        { date: '2026-01-26', sales: 7500 },
        { date: '2026-01-27', sales: 8100 },
        { date: '2026-01-28', sales: 9400 },
    ];

    const productData = [
        { name: 'AVL-WM 6020 S', value: 400 },
        { name: 'AVL-REF 7050 X', value: 300 },
        { name: 'AVL-VCC 3000 Aura', value: 300 },
        { name: 'AVL-DW 800 Premium', value: 200 },
    ];

    const COLORS = ['#000000', '#444444', '#888888', '#CCCCCC'];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Analytics & Insights</h1>
                    <p className="text-gray-400 text-sm">Real-time performance metrics and sales intelligence.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sales by Date */}
                <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100/50">
                    <div className="mb-10">
                        <h3 className="text-xl font-bold tracking-tight mb-1">Revenue Stream</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Growth performance over last 7 days</p>
                    </div>
                    <div className="h-96 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F0F0" />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#999' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                                />
                                <Line type="monotone" dataKey="sales" stroke="#000" strokeWidth={4} dot={{ r: 6, fill: '#000', strokeWidth: 0 }} activeDot={{ r: 8, strokeWidth: 0 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Most Popular Products */}
                <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100/50">
                    <div className="mb-10">
                        <h3 className="text-xl font-bold tracking-tight mb-1">Product Popularity</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Share based on current orders</p>
                    </div>
                    <div className="h-96 w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={productData}
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {productData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                                />
                                <Legend verticalAlign="bottom" align="center" iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { label: 'Conversion Rate', value: '4.85%', trend: '+0.5%' },
                    { label: 'Avg Order Value', value: '$842', trend: '+$12' },
                    { label: 'Retention Rate', value: '78%', trend: '+2%' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100/50 flex items-center justify-between">
                        <div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                            <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                        </div>
                        <span className="text-xs font-bold px-3 py-1.5 bg-green-50 text-green-500 rounded-full">{stat.trend}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminAnalytics;
