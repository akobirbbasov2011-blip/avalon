import React from 'react';
import { navData } from '../utils/navData';

const NavSection = ({ navKey, lang, translations }) => {
    const t = translations[lang] || translations['RU'];
    const data = navData[navKey];

    if (!data) return null;

    const description = data.description[lang] || data.description['RU'];
    const historyTitle = t.historyTitle[navKey] || t.historyTitle['company'];
    const detailedText = t.detailedText[navKey] || t.detailedText['company'];

    // Using images from navData
    const mainImage = data.images[0];
    const sideImage = data.images[1] || data.images[0];

    return (
        <section className="py-20 bg-white dark:bg-avalon-dark min-h-screen text-gray-900 dark:text-white transition-colors duration-500">
            <div className="container mx-auto px-6 md:px-12">
                {/* Header Section */}
                <div className="max-w-4xl mb-20 animate-fade-in">
                    <h1 className="text-5xl md:text-6xl font-light mb-10 tracking-tight">
                        {t.nav[navKey]}
                    </h1>
                    <p className="text-lg md:text-xl font-light leading-relaxed opacity-80">
                        {description}
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left: Image */}
                    <div className="lg:col-span-5 h-[400px] md:h-[600px] overflow-hidden rounded-[2.5rem] shadow-2xl animate-fade-in border border-gray-100 dark:border-white/5">
                        <img
                            src={sideImage}
                            alt={navKey}
                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                        />
                    </div>

                    {/* Right: History Text */}
                    <div className="lg:col-span-7 space-y-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div>
                            <h2 className="text-3xl md:text-4xl font-light mb-8 tracking-wide">
                                {historyTitle}
                            </h2>
                            <div className="space-y-6 text-base md:text-lg font-light leading-relaxed opacity-70">
                                <p>{detailedText}</p>
                                <p>
                                    AVALON was originally a small company that produced limited quantities of premium home appliance products for a special order.
                                    Over the years, the company has diligently won the love and loyalty of consumers in Western Europe.
                                    The secret of success lies in the embodiment of innovative design, high functionality and practicality.
                                </p>
                            </div>
                        </div>

                        {/* Extra Visual Detail (Optional, but adds to the luxury feel) */}
                        <div className="h-[1px] bg-gray-200 dark:bg-white/10 w-full"></div>

                        <div className="grid grid-cols-2 gap-8 pt-4">
                            <div>
                                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] mb-4 opacity-40">Founded</h4>
                                <p className="text-2xl font-light">1956</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] mb-4 opacity-40">Headquarters</h4>
                                <p className="text-2xl font-light">Western Europe</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="mt-32 h-64 bg-gray-50 dark:bg-white/5 relative overflow-hidden group rounded-[2.5rem]">
                    <img
                        src={mainImage}
                        alt="Production"
                        className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[14px] uppercase tracking-[0.5em] font-light border-b border-gray-400 dark:border-white/30 pb-2">
                            Innovation & Design
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NavSection;
