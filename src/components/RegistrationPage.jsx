import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaCheckCircle, FaChevronRight } from 'react-icons/fa';
import PhoneInput from './PhoneInput';

const RegistrationPage = ({ onRegister, lang, translations }) => {
    const t = translations[lang] || translations['RU'];
    const [step, setStep] = useState(1); // 1: Info, 2: Verification, 3: Success
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
    });
    const [verificationCode, setVerificationCode] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleInfoSubmit = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handleVerifySubmit = (e) => {
        e.preventDefault();
        setStep(3);
        // Automatically finalize after 6.5 seconds
        setTimeout(() => {
            onRegister(formData);
        }, 6500);
    };

    const handleFinalize = () => {
        onRegister(formData);
    };

    return (
        <div className="min-h-screen bg-[#F5F5F7] dark:bg-[#080808] flex items-center justify-center p-6 transition-colors duration-500">
            <div className="w-full max-w-xl bg-white dark:bg-zinc-900 rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 dark:border-white/5 animate-fade-in">
                {/* Progress Indicators */}
                <div className="flex bg-gray-50 dark:bg-white/5 p-8 border-b border-gray-100 dark:border-white/5">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex-grow flex items-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${step >= s ? 'bg-avalon-accent text-white shadow-lg shadow-avalon-accent/20' : 'bg-gray-200 dark:bg-white/10 text-gray-400'}`}>
                                {s}
                            </div>
                            {s < 3 && <div className={`flex-grow h-[2px] transition-all ${step > s ? 'bg-avalon-accent' : 'bg-gray-200 dark:bg-white/10'}`}></div>}
                        </div>
                    ))}
                </div>

                <div className="p-12 md:p-16">
                    {step === 1 && (
                        <div className="space-y-10 animate-fade-in-up">
                            <div className="space-y-4">
                                <h1 className="text-4xl font-extralight tracking-tight text-black dark:text-white uppercase leading-none">
                                    Xush kelibsiz <br />
                                    <span className="font-bold text-avalon-accent">AVALON</span> koinotiga
                                </h1>
                                <p className="text-gray-400 font-light text-sm uppercase tracking-widest">
                                    Iltimos, ma'lumotlaringizni kiriting
                                </p>
                            </div>

                            <form onSubmit={handleInfoSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Ism</label>
                                        <input
                                            required
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder="Akobir"
                                            className="w-full bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/10 px-6 py-4 rounded-2xl text-sm focus:outline-none focus:border-avalon-accent transition-all dark:text-white"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Familiya</label>
                                        <input
                                            required
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            placeholder="Rahimov"
                                            className="w-full bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/10 px-6 py-4 rounded-2xl text-sm focus:outline-none focus:border-avalon-accent transition-all dark:text-white"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">E-mail</label>
                                    <div className="relative">
                                        <FaEnvelope className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                                        <input
                                            required
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="example@mail.com"
                                            className="w-full bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/10 pl-14 pr-6 py-4 rounded-2xl text-sm focus:outline-none focus:border-avalon-accent transition-all dark:text-white"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Telefon raqam</label>
                                    <PhoneInput
                                        value={formData.phone}
                                        onChange={(val) => setFormData({ ...formData, phone: val })}
                                    />
                                </div>

                                <button type="submit" className="w-full bg-black dark:bg-white text-white dark:text-black py-6 rounded-[1.5rem] uppercase text-[10px] font-bold tracking-[0.4em] hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent dark:hover:text-white transition-all shadow-xl group">
                                    Davom etish <FaChevronRight className="inline ml-2 transform group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-10 animate-fade-in-up text-center">
                            <div className="space-y-4">
                                <h1 className="text-4xl font-extralight tracking-tight text-black dark:text-white uppercase leading-none">
                                    Tasdiqlash
                                </h1>
                                <p className="text-gray-400 font-light text-sm tracking-wide leading-relaxed">
                                    Biz <span className="text-avalon-accent font-medium">{formData.email}</span> manziliga kod yubordik. <br />
                                    Iltimos, ushbu kodni pastga kiriting.
                                </p>
                            </div>

                            <form onSubmit={handleVerifySubmit} className="space-y-8">
                                <input
                                    required
                                    type="text"
                                    maxLength="6"
                                    value={verificationCode}
                                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                                    placeholder="000 000"
                                    className="w-full bg-gray-50 dark:bg-black/20 border border-gray-100 dark:border-white/10 px-6 py-6 rounded-2xl text-4xl text-center tracking-[0.5em] focus:outline-none focus:border-avalon-accent transition-all dark:text-white font-light"
                                />

                                <button type="submit" className="w-full bg-black dark:bg-white text-white dark:text-black py-6 rounded-[1.5rem] uppercase text-[10px] font-bold tracking-[0.4em] hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent dark:hover:text-white transition-all shadow-xl group">
                                    Tasdiqlash
                                </button>

                                <button type="button" onClick={() => setStep(1)} className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-avalon-accent transition-colors">
                                    Ma'lumotlarni o'zgartirish
                                </button>
                            </form>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-10 animate-fade-in-up text-center">
                            <div className="flex justify-center">
                                <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center animate-bounce">
                                    <FaCheckCircle className="text-green-500 text-5xl" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h1 className="text-4xl font-extralight tracking-tight text-black dark:text-white uppercase leading-none">
                                    Muvaffaqiyatli!
                                </h1>
                                <p className="text-gray-400 font-light text-lg">
                                    Xush kelibsiz, <span className="text-black dark:text-white font-medium">{formData.firstName}</span>. <br />
                                    Barcha eshiklar siz uchun ochiq.
                                </p>
                            </div>

                            <button onClick={handleFinalize} className="w-full bg-black dark:bg-white text-white dark:text-black py-6 rounded-[1.5rem] uppercase text-[10px] font-bold tracking-[0.4em] hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent dark:hover:text-white transition-all shadow-xl">
                                Saytga kirish
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RegistrationPage;
