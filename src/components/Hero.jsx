import React from 'react';
import { FaArrowRight } from "react-icons/fa6";

const Hero = ({ lang, translations, onViewClick, user }) => {
    const t = translations[lang] || translations['RU'];

    return (
        <section className="relative w-full h-[90vh] bg-[#F5F5F7] dark:bg-[#080808] overflow-hidden flex items-center">
            {/* Main Visual */}
            <div className="container mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <div className="flex flex-col space-y-10 animate-fade-in order-2 lg:order-1">
                    <div className="space-y-4">
                        <span className="text-xs font-bold tracking-[0.4em] text-avalon-accent uppercase flex items-center">
                            <span className="w-8 h-[1px] bg-avalon-accent mr-4"></span>
                            {user ? `${t.welcome}, ${user.firstName}!` : t.newCollection}
                        </span>
                        <h1 className="text-5xl md:text-8xl font-extralight leading-[1] tracking-tighter text-black dark:text-white uppercase">
                            {t.premiumHousehold}
                        </h1>
                    </div>

                    <p className="text-xl text-black/50 dark:text-white/40 font-light leading-relaxed max-w-md">
                        {t.heroDesc}
                    </p>

                    <button
                        onClick={onViewClick}
                        className="group flex items-center bg-black dark:bg-white text-white dark:text-black py-6 px-10 rounded-2xl w-fit transition-all hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent dark:hover:text-white shadow-2xl hover:shadow-avalon-accent/30 hover:-translate-y-1 active:scale-95"
                    >
                        <span className="text-xs uppercase tracking-[0.3em] font-bold">
                            {t.exploreCatalog}
                        </span>
                        <FaArrowRight className="ml-6 transform group-hover:translate-x-2 transition-transform duration-300 text-sm" />
                    </button>

                    <div className="pt-12 grid grid-cols-3 gap-8 border-t border-gray-200 dark:border-white/5 w-full max-w-sm">
                        <div>
                            <p className="text-2xl font-light text-black dark:text-white">10Y</p>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400">{t.warranty}</p>
                        </div>
                        <div>
                            <p className="text-2xl font-light text-black dark:text-white">A+++</p>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400">{t.efficiency}</p>
                        </div>
                        <div>
                            <p className="text-2xl font-light text-black dark:text-white">Eco</p>
                            <p className="text-[10px] uppercase tracking-widest text-gray-400">{t.friendly}</p>
                        </div>
                    </div>
                </div>

                {/* Right Content: Premium Image */}
                <div className="relative order-1 lg:order-2 flex justify-center">
                    <div className="relative w-full aspect-square max-w-lg lg:max-w-xl">
                        {/* Decorative Circles */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-gray-200/50 to-transparent dark:from-white/5 rounded-full blur-3xl opacity-50 scale-150 animate-pulse"></div>

                        <img
                            src="/products/washing_machine.png"
                            alt="Washing Machine"
                            className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)] dark:drop-shadow-[0_35px_35px_rgba(255,255,255,0.05)] transform hover:scale-105 transition-transform duration-1000"
                        />
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 right-12 hidden lg:flex flex-col items-center space-y-4">
                <span className="text-[10px] uppercase tracking-[0.5em] text-gray-400 vertical-text">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-gray-300 to-transparent dark:from-white/20"></div>
            </div>
        </section>
    );
};

export default Hero;
