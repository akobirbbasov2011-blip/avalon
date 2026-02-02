import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaStar, FaArrowRight } from 'react-icons/fa6';
import { productsData } from '../utils/productsData';

const FeaturedProducts = ({ lang, translations, favorites, toggleFavorite, onBuyNow }) => {
    const t = translations[lang] || translations['RU'];

    // Get 4 featured products
    const featured = productsData.slice(0, 4);

    const isFavorite = (id) => favorites.some(p => p.id === id);

    return (
        <section className="py-32 bg-white dark:bg-avalon-dark transition-colors duration-500 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                <header className="mb-20 flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
                    <div className="space-y-4">
                        <span className="text-xs font-bold tracking-[0.4em] text-avalon-accent uppercase flex items-center">
                            <span className="w-8 h-[1px] bg-avalon-accent mr-4"></span>
                            {t.handpicked}
                        </span>
                        <h2 className="text-5xl md:text-6xl font-extralight uppercase tracking-tight text-gray-900 dark:text-white">
                            {t.productsTitle}
                        </h2>
                    </div>

                    <Link
                        to="/products"
                        className="group flex items-center space-x-4 text-black dark:text-white uppercase text-[10px] font-bold tracking-[0.3em] pb-2 hover:text-avalon-accent transition-all"
                    >
                        <span>{t.viewCatalog}</span>
                        <FaArrowRight className="transform group-hover:translate-x-2 transition-transform duration-300" />
                    </Link>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {featured.map((product) => (
                        <div key={product.id} className="group relative">
                            <Link
                                to={`/product/${product.id}`}
                                className="block aspect-[4/5] bg-[#F8F8F9] dark:bg-white/5 rounded-[2.5rem] p-8 mb-8 overflow-hidden relative group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-700"
                            >
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                                />

                                <div className="absolute top-6 right-6">
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            toggleFavorite(product);
                                        }}
                                        className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md active:scale-90 transition-all ${isFavorite(product.id) ? 'bg-red-500 text-white shadow-xl' : 'bg-white/80 dark:bg-white/10 text-gray-400 opacity-0 group-hover:opacity-100'}`}
                                    >
                                        {isFavorite(product.id) ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
                                    </button>
                                </div>
                            </Link>

                            <div className="space-y-3 px-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-lg font-light text-gray-900 dark:text-white tracking-tight group-hover:text-avalon-accent transition-colors">
                                            {product.title}
                                        </h3>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                                            {product.specs[0]}
                                        </p>
                                    </div>
                                    <p className="text-lg font-medium text-gray-900 dark:text-white">
                                        {product.price}
                                    </p>
                                </div>

                                <div className="flex items-center space-x-1">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            size={12}
                                            className={i < product.rating ? "text-[#FFB800]" : "text-gray-200 dark:text-white/10"}
                                        />
                                    ))}
                                </div>

                                <button
                                    onClick={() => onBuyNow(product)}
                                    className="w-full mt-4 py-4 bg-transparent border border-black dark:border-white text-black dark:text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black active:scale-95 transition-all rounded-xl opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-500"
                                >
                                    {t.quickBuy}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
