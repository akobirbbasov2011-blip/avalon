import React, { useState } from 'react';
import PhoneInput from './PhoneInput';

const Contact = ({ lang, translations }) => {
    const t = translations[lang] || translations['RU'];
    const [isSubmitted, setIsSubmitted] = useState(false);

    return (
        <section className="py-32 bg-white dark:bg-avalon-dark text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-500">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-avalon-accent/5 blur-[120px] pointer-events-none"></div>

            <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
                <div className="flex flex-col justify-center space-y-10 animate-fade-in">
                    <div className="space-y-4">
                        <span className="text-xs font-bold tracking-[0.4em] text-avalon-accent uppercase flex items-center">
                            <span className="w-8 h-[1px] bg-avalon-accent mr-4"></span>
                            Get in Touch
                        </span>
                        <h2 className="text-5xl md:text-6xl font-extralight uppercase tracking-tight leading-none">
                            {t.contactTitle}
                        </h2>
                    </div>

                    <p className="text-gray-500 dark:text-white/40 font-light max-w-sm text-lg leading-relaxed">
                        Have a question about our premium collection? Our experts are ready to assist you.
                    </p>

                    <div className="space-y-8 pt-6">
                        <div className="flex items-center space-x-6 group">
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center border border-gray-100 dark:border-white/10 group-hover:bg-avalon-accent transition-colors duration-500">
                                <div className="w-2 h-2 rounded-full bg-avalon-accent group-hover:bg-white"></div>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Call Us</p>
                                <p className="text-lg font-light tracking-tight">+998 71 200 48 48</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-6 group">
                            <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/5 flex items-center justify-center border border-gray-100 dark:border-white/10 group-hover:bg-avalon-accent transition-colors duration-500">
                                <div className="w-2 h-2 rounded-full bg-avalon-accent group-hover:bg-white"></div>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email Us</p>
                                <p className="text-lg font-light tracking-tight">support@avalon.uz</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#F8F8F9] dark:bg-white/5 p-12 md:p-16 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-2xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    {!isSubmitted ? (
                        <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); }}>
                            <div className="space-y-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{t.yourName}</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder={t.yourName}
                                        className="w-full bg-white dark:bg-white/10 border-b border-gray-200 dark:border-white/10 px-0 py-4 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-avalon-accent transition-colors bg-transparent border-t-0 border-x-0"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{t.yourEmail}</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder={t.yourEmail}
                                            className="w-full bg-white dark:bg-white/10 border-b border-gray-200 dark:border-white/10 px-0 py-4 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-avalon-accent transition-colors bg-transparent border-t-0 border-x-0"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{t.yourPhone}</label>
                                        <PhoneInput />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{t.yourQuestion}</label>
                                    <textarea
                                        rows="3"
                                        placeholder={t.yourQuestion}
                                        className="w-full bg-white dark:bg-white/10 border-b border-gray-200 dark:border-white/10 px-0 py-4 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-avalon-accent transition-colors resize-none bg-transparent border-t-0 border-x-0"
                                    ></textarea>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full md:w-auto bg-black dark:bg-white text-white dark:text-black px-12 py-5 rounded-2xl uppercase text-[10px] font-bold tracking-[0.4em] hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent dark:hover:text-white transition-all duration-300 shadow-xl"
                            >
                                {t.send}
                            </button>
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
                            <h3 className="text-2xl font-light uppercase tracking-wider mb-4">
                                {lang === 'UZ' ? 'Muvaffaqiyatli!' : 'Успешно!'}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-10 leading-relaxed max-w-xs">
                                {lang === 'UZ'
                                    ? "Sizning xabaringiz qabul qilindi. Tez orada mutaxassislarimiz bog'lanishadi."
                                    : "Ваше сообщение принято. В ближайшее время наши специалисты свяжутся с вами."}
                            </p>
                            <button
                                onClick={() => setIsSubmitted(false)}
                                className="px-10 py-5 border-2 border-black dark:border-white text-black dark:text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all rounded-xl"
                            >
                                {lang === 'UZ' ? 'Yana yuborish' : 'Отправить еще раз'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;
