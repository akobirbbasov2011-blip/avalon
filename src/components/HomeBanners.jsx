import React from 'react';
import { FaArrowRight } from 'react-icons/fa6';

const HomeBanners = ({ lang, translations, onNavigate }) => {
    const t = translations[lang] || translations['RU'];

    return (
        <section className="py-20 bg-white dark:bg-avalon-dark transition-colors duration-500">
            <div className="container mx-auto px-6 md:px-12 space-y-20">
                {/* Row 1: Split Banners */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Refrigerator */}
                    <div
                        onClick={() => onNavigate('refrigerators')}
                        className="group relative h-[600px] rounded-[3rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-700"
                    >
                        <img
                            src="/products/refrigerator.png"
                            alt="Refrigerators"
                            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-[2s] ease-out opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

                        <div className="absolute inset-0 p-12 flex flex-col justify-end items-start text-white">
                            <span className="text-xs font-bold tracking-[0.4em] uppercase mb-4 opacity-80">Preserving Freshness</span>
                            <h2 className="text-4xl md:text-5xl font-extralight mb-6 tracking-tight uppercase leading-none">
                                {t.refrigerators}
                            </h2>
                            <p className="text-sm text-white/70 mb-8 max-w-sm font-light leading-relaxed">
                                Advanced cooling technology meet architectural design for your modern kitchen.
                            </p>
                            <div className="flex items-center space-x-4 border-b border-white/30 pb-2 group-hover:border-white transition-all">
                                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Discover Series</span>
                                <FaArrowRight className="text-sm transform group-hover:translate-x-2 transition-transform duration-300" />
                            </div>
                        </div>
                    </div>

                    {/* Vacuum Cleaner */}
                    <div
                        onClick={() => onNavigate('vacuum-cleaners')}
                        className="group relative h-[600px] rounded-[3rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-700 bg-[#EFEFEF] dark:bg-zinc-900"
                    >
                        <img
                            src="/products/vacuum.png"
                            alt="Vacuum Cleaners"
                            className="absolute inset-0 w-full h-full object-contain p-20 transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
                        />

                        <div className="absolute inset-0 p-12 flex flex-col justify-center items-start">
                            <span className="text-xs font-bold tracking-[0.4em] uppercase mb-4 text-avalon-accent">Pure Efficiency</span>
                            <h2 className="text-4xl md:text-5xl font-extralight mb-6 tracking-tight uppercase leading-none text-black dark:text-white">
                                {t.vacuumCleaners}
                            </h2>
                            <p className="text-sm text-black/50 dark:text-white/40 mb-8 max-w-sm font-light leading-relaxed">
                                Uncompromising suction power in a sleek, lightweight cordless package.
                            </p>
                            <div className="flex items-center space-x-4 border-b border-black/10 dark:border-white/10 pb-2 group-hover:border-black dark:group-hover:border-white transition-all text-black dark:text-white">
                                <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Explore Now</span>
                                <FaArrowRight className="text-sm transform group-hover:translate-x-2 transition-transform duration-300" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Row 2: Full Width Banner */}
                <div
                    onClick={() => onNavigate('dishwashers')}
                    className="group relative h-[600px] rounded-[3rem] overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-700"
                >
                    <img
                        src="/products/dishwasher.png"
                        alt="Dishwashers"
                        className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[3s] ease-out"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>

                    <div className="absolute inset-0 p-12 md:p-24 flex flex-col justify-center items-center text-center text-white">
                        <span className="text-xs font-bold tracking-[0.5em] uppercase mb-6 opacity-70">Invisible Excellence</span>
                        <h2 className="text-5xl md:text-7xl font-extralight mb-8 tracking-tighter uppercase leading-tight max-w-4xl">
                            {t.dishwashers}
                        </h2>
                        <p className="text-base md:text-lg text-white/70 mb-10 max-w-xl font-light leading-relaxed">
                            Engineered for silence and performance. Your most essential assistant in the heart of your home.
                        </p>
                        <button className="bg-white text-black py-4 px-12 rounded-2xl text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-avalon-accent hover:text-white transition-all shadow-2xl">
                            View Full Collection
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HomeBanners;
