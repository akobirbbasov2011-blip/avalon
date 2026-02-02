import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserShield, FaLock, FaArrowRight } from 'react-icons/fa';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock authentication
        if (email && password) {
            navigate('/admin');
        }
    };

    return (
        <div className="min-h-screen bg-[#F4F7FE] flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background Accents */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-black/5 rounded-full blur-[100px]"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-black/5 rounded-full blur-[100px]"></div>

            <div className="w-full max-w-lg animate-fade-in relative z-10">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold tracking-[0.3em] text-black mb-4 uppercase">AVALON</h1>
                    <p className="text-[10px] uppercase font-bold tracking-[0.5em] text-gray-400">Control Panel Administration</p>
                </div>

                <div className="bg-white p-12 md:p-16 rounded-[3.5rem] shadow-2xl shadow-black/5 border border-white">
                    <div className="flex justify-center mb-10">
                        <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-black/20">
                            <FaUserShield size={32} />
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-center mb-10 tracking-tight">Security Access Only</h2>

                    <form onSubmit={handleLogin} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Administrator ID</label>
                            <div className="relative group">
                                <FaUserShield className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@avalon.uz"
                                    className="w-full bg-gray-50 border-none rounded-2xl pl-14 pr-6 py-5 focus:ring-4 focus:ring-black/5 outline-none transition-all text-sm font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 ml-2">Access Key</label>
                            <div className="relative group">
                                <FaLock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-black transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••••••"
                                    className="w-full bg-gray-50 border-none rounded-2xl pl-14 pr-6 py-5 focus:ring-4 focus:ring-black/5 outline-none transition-all text-sm font-medium"
                                />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full bg-black text-white py-6 rounded-2xl uppercase text-[11px] font-bold tracking-[0.4em] flex items-center justify-center space-x-4 hover:bg-zinc-800 shadow-2xl shadow-black/10 active:scale-95 transition-all"
                            >
                                <span>Authorize Login</span>
                                <FaArrowRight size={12} className="opacity-50" />
                            </button>
                        </div>
                    </form>

                    <p className="mt-12 text-center text-[9px] uppercase tracking-widest text-gray-400 font-bold leading-relaxed">
                        Authorized personnel only. All access attempts are monitored and recorded by AVALON SECURITY SYSTEMS.
                    </p>
                </div>

                <div className="mt-12 text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-black transition-colors"
                    >
                        Return to Public Store
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
