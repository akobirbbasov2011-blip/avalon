import { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const RegistrationModal = ({ isOpen, onClose, t, user, onLogout }) => {
    const [view, setView] = useState('login'); // 'login' or 'register'
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setView('login');
            setIsSuccess(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    if (user) {
        return (
            <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                <div className="bg-white dark:bg-zinc-900 text-black dark:text-white w-full max-w-md p-10 relative shadow-2xl rounded-[2.5rem] transition-colors duration-500 border border-gray-100 dark:border-white/5">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white transition-colors p-2"
                    >
                        <FaTimes size={20} />
                    </button>

                    <div className="text-center mb-10">
                        <div className="w-20 h-20 bg-avalon-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-3xl font-light text-avalon-accent">{user.firstName[0]}{user.lastName[0]}</span>
                        </div>
                        <h2 className="text-2xl font-light uppercase tracking-wider mb-2 opacity-80">
                            Mening Profilim
                        </h2>
                    </div>

                    <div className="space-y-8 mb-10">
                        <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/5 pb-4">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">F.I.SH</span>
                            <span className="text-sm font-light">{user.firstName} {user.lastName}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/5 pb-4">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">E-mail</span>
                            <span className="text-sm font-light">{user.email}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/5 pb-4">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Telefon</span>
                            <span className="text-sm font-light">{user.phone}</span>
                        </div>
                    </div>

                    <button
                        onClick={onLogout}
                        className="w-full bg-red-500/10 text-red-500 py-5 rounded-2xl uppercase text-[10px] font-bold tracking-[0.3em] hover:bg-red-500 hover:text-white transition-all"
                    >
                        Chiqish
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-zinc-900 text-black dark:text-white w-full max-w-md p-10 relative shadow-2xl rounded-[2.5rem] transition-colors duration-500 border border-gray-100 dark:border-white/5">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white transition-colors p-2"
                >
                    <FaTimes size={20} />
                </button>

                <div className="text-center mb-8">
                    <h2 className="text-2xl font-light uppercase tracking-wider mb-2 opacity-80">
                        {isSuccess ? (view === 'login' ? 'Xush Kelibsiz!' : 'Muvaffaqiyatli!') : (view === 'login' ? t.loginTitle : t.registerAccount)}
                    </h2>
                </div>

                {!isSuccess ? (
                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsSuccess(true); }}>
                        {view === 'register' && (
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase text-gray-400 tracking-[0.2em]">{t.yourName}</label>
                                <input
                                    required
                                    type="text"
                                    placeholder={t.yourName}
                                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 px-4 py-4 rounded-2xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                                />
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase text-gray-400 tracking-[0.2em]">E-mail</label>
                            <input
                                required
                                type="email"
                                placeholder={t.emailPlaceholder}
                                className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 px-4 py-4 rounded-2xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase text-gray-400 tracking-[0.2em]">Password</label>
                            <input
                                required
                                type="password"
                                placeholder="****************"
                                className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 px-4 py-4 rounded-2xl text-sm focus:outline-none focus:border-black dark:focus:border-white transition-colors dark:text-white"
                            />
                        </div>

                        <div className="flex flex-col space-y-4 pt-4">
                            <button type="submit" className="w-full bg-black dark:bg-white text-white dark:text-black py-5 rounded-2xl uppercase text-[10px] font-bold tracking-[0.3em] hover:opacity-90 transition-all shadow-xl">
                                {view === 'login' ? t.enter : t.register}
                            </button>

                            <div className="flex flex-col items-center space-y-3 text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-4">
                                {view === 'login' ? (
                                    <>
                                        <a href="#" className="hover:text-avalon-accent transition-colors">{t.forgotPassword}</a>
                                        <button
                                            type="button"
                                            onClick={() => setView('register')}
                                            className="hover:text-avalon-accent transition-colors uppercase"
                                        >
                                            {t.registerAccount}
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => setView('login')}
                                        className="hover:text-avalon-accent transition-colors uppercase"
                                    >
                                        {t.loginTitle}
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center py-10 animate-in fade-in zoom-in duration-500">
                        <div className="w-20 h-20 bg-green-500/10 flex items-center justify-center rounded-full mb-8">
                            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                </svg>
                            </div>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-10 leading-relaxed max-w-xs uppercase tracking-widest font-bold">
                            {view === 'login'
                                ? "Hisobingizga muvaffaqiyatli kirdingiz!"
                                : "Profilingiz muvaffaqiyatli yaratildi!"}
                        </p>
                        <button
                            onClick={onClose}
                            className="w-full bg-black dark:bg-white text-white dark:text-black py-5 rounded-2xl uppercase text-[10px] font-bold tracking-[0.3em] hover:opacity-90 transition-all shadow-xl"
                        >
                            Darchani yopish
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RegistrationModal;
