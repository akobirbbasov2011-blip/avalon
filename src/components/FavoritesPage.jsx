import React from 'react';
import { FaHeart, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const FavoritesPage = ({ lang, translations, favorites, toggleFavorite, onBuyNow }) => {
    const t = translations[lang] || translations['RU'];

    return (
        <div className="min-h-[80vh] py-24 px-12 animate-fade-in bg-white dark:bg-avalon-dark transition-colors duration-500">
            <div className="container mx-auto">
                <header className="mb-16 flex flex-col items-center">
                    <h1 className="text-5xl font-light uppercase tracking-[0.4em] text-gray-900 dark:text-white mb-4">
                        {t.favorites}
                    </h1>
                    <div className="w-24 h-[1px] bg-avalon-accent opacity-50"></div>
                </header>

                {favorites.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-8">
                        <div className="relative">
                            <FaHeart size={100} className="text-gray-100 dark:text-white/5" />
                            <FaHeart size={40} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-avalon-accent opacity-20" />
                        </div>
                        <p className="text-xl font-light tracking-widest uppercase opacity-40">
                            {t.noFavorites}
                        </p>
                        <Link
                            to="/products"
                            className="bg-black dark:bg-white text-white dark:text-black px-12 py-4 uppercase text-xs font-bold tracking-[0.2em] transition-all hover:bg-avalon-accent hover:text-white hover:-translate-y-1"
                        >
                            {t.view} {t.nav.production}
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
                        {favorites.map((product) => (
                            <div key={product.id} className="group relative bg-white dark:bg-white/5 border border-gray-100 dark:border-white/5 p-8 flex flex-col transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                                {/* Remove Button */}
                                <button
                                    onClick={() => toggleFavorite(product)}
                                    className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors z-20"
                                    title="Remove from favorites"
                                >
                                    <FaTrash size={14} />
                                </button>

                                {/* Product Image */}
                                <Link to={`/product/${product.id}`} className="aspect-square bg-gray-50 dark:bg-white/5 mb-8 p-4 flex items-center justify-center overflow-hidden cursor-pointer">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="max-w-full max-h-full object-contain mix-blend-multiply dark:mix-blend-normal transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                </Link>

                                {/* Content */}
                                <div className="flex-grow flex flex-col justify-between">
                                    <div>
                                        <Link to={`/product/${product.id}`} className="text-lg font-light uppercase tracking-wider mb-2 line-clamp-2 hover:text-avalon-accent transition-colors block">
                                            {product.title}
                                        </Link>
                                        <p className="text-xl font-medium text-avalon-accent mb-6">
                                            {product.price}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => onBuyNow(product)}
                                        className="w-full bg-black dark:bg-white text-white dark:text-black py-4 uppercase text-xs font-bold tracking-[0.2em] transition-all hover:bg-avalon-accent hover:text-white"
                                    >
                                        {t.buyNow}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FavoritesPage;
