import React, { useState } from 'react';
import { FaGlobe, FaImage, FaPalette, FaHistory, FaCheck, FaBell, FaShieldAlt, FaSave } from 'react-icons/fa';

const AdminSettings = () => {
    const [theme, setTheme] = useState('light');
    const [languages, setLanguages] = useState({ ru: true, uz: true, en: true });

    return (
        <div className="space-y-8 animate-fade-in max-w-5xl">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">System Settings</h1>
                    <p className="text-gray-400 text-sm">Configure your website's core settings and preferences.</p>
                </div>
                <button className="flex items-center space-x-3 bg-black text-white px-10 py-4 rounded-2xl hover:bg-zinc-800 transition-all shadow-xl shadow-black/10 active:scale-95">
                    <FaSave size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Save All Changes</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Navigation */}
                <div className="lg:col-span-1 space-y-4">
                    {[
                        { name: 'General', icon: FaGlobe, desc: 'Site info & localization' },
                        { name: 'Branding', icon: FaImage, desc: 'Logos & brand identity' },
                        { name: 'Appearance', icon: FaPalette, desc: 'Themes & customization' },
                        { name: 'Security', icon: FaShieldAlt, desc: 'Roles & permissions' },
                        { name: 'Notifications', icon: FaBell, desc: 'Email & system alerts' },
                    ].map((tab, idx) => (
                        <button key={tab.name} className={`w-full flex items-center space-x-4 p-5 rounded-[2rem] transition-all border ${idx === 0 ? 'bg-white shadow-xl border-gray-100' : 'bg-transparent border-transparent text-gray-400 hover:bg-white/50 hover:border-gray-100 hover:text-black hover:shadow-lg'}`}>
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${idx === 0 ? 'bg-black text-white shadow-lg' : 'bg-white border border-gray-100 group-hover:bg-gray-50'}`}>
                                <tab.icon size={18} />
                            </div>
                            <div className="text-left">
                                <p className="text-xs font-bold uppercase tracking-widest">{tab.name}</p>
                                <p className="text-[10px] opacity-60 font-medium ">{tab.desc}</p>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Right Column - Content */}
                <div className="lg:col-span-2 space-y-8">
                    {/* General Section */}
                    <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100/50 space-y-10">
                        <section>
                            <h3 className="text-lg font-bold tracking-tight mb-6">General Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Website Name</label>
                                    <input type="text" defaultValue="AVALON" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Support Email</label>
                                    <input type="email" defaultValue="support@avalon.uz" className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm" />
                                </div>
                            </div>
                        </section>

                        <div className="h-[1px] bg-gray-50 w-full"></div>

                        <section>
                            <h3 className="text-lg font-bold tracking-tight mb-6">Language Support</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {[
                                    { key: 'uz', name: 'Uzbek' },
                                    { key: 'ru', name: 'Russian' },
                                    { key: 'en', name: 'English' },
                                ].map((lang) => (
                                    <div
                                        key={lang.key}
                                        onClick={() => setLanguages({ ...languages, [lang.key]: !languages[lang.key] })}
                                        className={`p-6 rounded-3xl border transition-all cursor-pointer flex flex-col items-center justify-center text-center space-y-4 ${languages[lang.key] ? 'bg-black text-white border-black shadow-xl ring-4 ring-black/5' : 'bg-gray-50 border-gray-100 text-gray-400'}`}
                                    >
                                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${languages[lang.key] ? 'border-white bg-white/20' : 'border-gray-200 bg-white'}`}>
                                            {languages[lang.key] && <FaCheck size={10} />}
                                        </div>
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{lang.name}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <div className="h-[1px] bg-gray-50 w-full"></div>

                        <section>
                            <h3 className="text-lg font-bold tracking-tight mb-6">Theme Preference</h3>
                            <div className="flex space-x-6">
                                <button
                                    onClick={() => setTheme('light')}
                                    className={`flex-grow p-6 rounded-3xl border transition-all flex items-center justify-between ${theme === 'light' ? 'bg-white border-black shadow-xl ring-4 ring-black/5' : 'bg-gray-50 border-gray-100 text-gray-400'}`}
                                >
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Light Theme</span>
                                    <div className={`w-4 h-4 rounded-full border-2 ${theme === 'light' ? 'bg-black border-black' : 'border-gray-200 bg-white'}`}></div>
                                </button>
                                <button
                                    onClick={() => setTheme('dark')}
                                    className={`flex-grow p-6 rounded-3xl border transition-all flex items-center justify-between ${theme === 'dark' ? 'bg-zinc-900 border-zinc-900 text-white shadow-xl ring-4 ring-zinc-900/10' : 'bg-gray-50 border-gray-100 text-gray-400'}`}
                                >
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Dark Theme</span>
                                    <div className={`w-4 h-4 rounded-full border-2 ${theme === 'dark' ? 'bg-white border-white' : 'border-gray-200 bg-white'}`}></div>
                                </button>
                            </div>
                        </section>
                    </div>

                    {/* Branding Section (Small Preview) */}
                    <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100/50">
                        <h3 className="text-lg font-bold tracking-tight mb-8">Brand Identity</h3>
                        <div className="flex items-center space-x-12">
                            <div className="space-y-4">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Main Logo</p>
                                <div className="w-32 h-32 bg-gray-50 rounded-3xl flex items-center justify-center border-2 border-dashed border-gray-200 group hover:border-black transition-all cursor-pointer">
                                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100">Upload</span>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Favicon</p>
                                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-200 group hover:border-black transition-all cursor-pointer">
                                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100">?</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
