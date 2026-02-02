import React, { useState } from 'react';

const Newsletter = ({ lang, translations }) => {
    const t = translations[lang] || translations['RU'];
    const [isSubscribed, setIsSubscribed] = useState(false);

    return (
        <section className="py-20 bg-avalon-accent text-white relative overflow-hidden transition-colors duration-500">
            <div className="absolute inset-0 bg-black/10 backdrop-blur-3xl"></div>

            <div className="container mx-auto px-12 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="md:w-1/2">
                    <h3 className="text-2xl font-light uppercase tracking-wider mb-2">{t.newsletterTitle}</h3>
                    <p className="text-white/80 text-sm font-light">Join our exclusive community for the latest updates.</p>
                </div>

                <div className="w-full md:w-1/2 max-w-md">
                    {!isSubscribed ? (
                        <form className="flex" onSubmit={(e) => { e.preventDefault(); setIsSubscribed(true); }}>
                            <input
                                required
                                type="email"
                                placeholder={t.newsletterPlaceholder}
                                className="flex-grow bg-white px-4 py-3 text-black text-sm focus:outline-none placeholder-gray-400"
                            />
                            <button
                                type="submit"
                                className="bg-black text-white px-6 py-3 uppercase text-xs font-bold tracking-widest hover:bg-zinc-800 transition-colors"
                            >
                                {t.subscribe}
                            </button>
                        </form>
                    ) : (
                        <div className="flex items-center space-x-4 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-avalon-accent">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                </svg>
                            </div>
                            <p className="text-lg font-light uppercase tracking-widest">
                                {lang === 'UZ' ? 'Obuna bo\'ldingiz!' : 'Вы подписались!'}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
