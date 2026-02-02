import React, { useState, useCallback } from 'react';
import { FaHeart, FaStar, FaRegHeart } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { productsData } from '../utils/productsData';
import ProductFilters from './ProductFilters';

const Products = ({ lang, translations, favorites, toggleFavorite, searchQuery, selectedCategory, onBuyNow }) => {
    const t = translations[lang] || translations['RU'];

    // Filter and sort states
    const [filters, setFilters] = useState({
        priceRange: { min: '', max: '' },
        brands: [],
        categories: [],
        energyClasses: []
    });
    const [liveSearch, setLiveSearch] = useState('');
    const [sortBy, setSortBy] = useState('');

    // Filter change handlers
    const handleFilterChange = useCallback((newFilters) => {
        setFilters(newFilters);
    }, []);

    const handleSearchChange = useCallback((query) => {
        setLiveSearch(query);
    }, []);

    const handleSortChange = useCallback((sort) => {
        setSortBy(sort);
    }, []);

    // Apply all filters
    let filteredProducts = productsData.filter(product => {
        // Category filter (from props or filters)
        const matchesCategory = selectedCategory
            ? product.category === selectedCategory
            : filters.categories.length > 0
                ? filters.categories.includes(product.category)
                : true;

        // Search filter (live search takes priority)
        const searchTerm = liveSearch || searchQuery || '';
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());

        // Price range filter
        const matchesPrice =
            (!filters.priceRange.min || product.priceValue >= parseInt(filters.priceRange.min)) &&
            (!filters.priceRange.max || product.priceValue <= parseInt(filters.priceRange.max));

        // Brand filter
        const matchesBrand = filters.brands.length === 0 || filters.brands.includes(product.brand);

        // Energy class filter
        const matchesEnergy = filters.energyClasses.length === 0 || filters.energyClasses.includes(product.energyClass);

        return matchesCategory && matchesSearch && matchesPrice && matchesBrand && matchesEnergy;
    });

    // Apply sorting
    if (sortBy === 'price-asc') {
        filteredProducts = [...filteredProducts].sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === 'price-desc') {
        filteredProducts = [...filteredProducts].sort((a, b) => b.priceValue - a.priceValue);
    } else if (sortBy === 'new') {
        filteredProducts = [...filteredProducts].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortBy === 'top-seller') {
        filteredProducts = [...filteredProducts].sort((a, b) => (b.topSeller ? 1 : 0) - (a.topSeller ? 1 : 0));
    }

    const isFavorite = (id) => favorites.some(p => p.id === id);

    return (
        <section className="py-20 bg-white dark:bg-avalon-dark min-h-screen transition-colors duration-300">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 border-b border-gray-100 dark:border-white/5 pb-8">
                    <h2 className="text-5xl font-extralight uppercase tracking-[0.2em] text-gray-900 dark:text-white">
                        {selectedCategory ? t[selectedCategory.replace(/-([a-z])/g, (g) => g[1].toUpperCase())] : t.productsTitle}
                    </h2>
                    <div className="text-gray-400 text-xs tracking-[0.3em] uppercase mt-4 md:mt-0">
                        {filteredProducts.length} {t.nav.production}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Filters Sidebar */}
                    <div className="lg:col-span-3">
                        <ProductFilters
                            onFilterChange={handleFilterChange}
                            onSearchChange={handleSearchChange}
                            onSortChange={handleSortChange}
                            lang={lang}
                            translations={translations}
                        />
                    </div>

                    {/* Products Grid */}
                    <div className="lg:col-span-9">
                        {filteredProducts.length === 0 ? (
                            <div className="text-center text-gray-400 py-32 border border-dashed border-gray-200 dark:border-white/10 rounded-3xl">
                                <p className="text-2xl font-light tracking-widest uppercase opacity-50">{t.noResults}</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-12">
                                {filteredProducts.map((product) => (
                                    <Link
                                        to={`/product/${product.id}`}
                                        key={product.id}
                                        className="group flex flex-col md:flex-row bg-[#FBFBFC] dark:bg-white/5 rounded-[2.5rem] p-8 md:p-12 hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 items-center relative overflow-hidden"
                                    >
                                        {/* Left: Vertical Thumbnails */}
                                        <div className="hidden md:flex flex-col space-y-4 w-24">
                                            {(product.thumbnails || [product.image]).map((thumb, idx) => (
                                                <div key={idx} className="aspect-square w-20 rounded-2xl bg-white dark:bg-white/10 p-2 flex items-center justify-center border border-gray-100 dark:border-white/5 group-hover:border-avalon-accent/30 transition-colors">
                                                    <img src={thumb} alt="thumb" className="max-w-full max-h-full object-contain" />
                                                </div>
                                            ))}
                                        </div>

                                        {/* Center: Large Image */}
                                        <div className="flex-grow flex items-center justify-center py-8">
                                            <div className="relative w-full max-w-md aspect-square flex items-center justify-center overflow-hidden">
                                                <img
                                                    src={product.image}
                                                    alt={product.title}
                                                    className="max-w-full max-h-full object-contain transform group-hover:scale-110 transition-transform duration-1000 ease-out drop-shadow-2xl"
                                                />
                                            </div>
                                        </div>

                                        {/* Right: Product Info */}
                                        <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                                            <div className="space-y-2">
                                                <p className="text-sm font-bold tracking-[0.3em] text-avalon-accent uppercase">AVALON PREMIUM</p>
                                                <h3 className="text-3xl md:text-4xl font-light text-gray-900 dark:text-white tracking-tight leading-tight">
                                                    {product.title}
                                                </h3>
                                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{t.article}: {product.article}</p>
                                            </div>

                                            {/* Star Rating */}
                                            <div className="flex space-x-1.5 bg-white/50 dark:bg-white/5 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
                                                {[...Array(5)].map((_, i) => (
                                                    <FaStar
                                                        key={i}
                                                        size={16}
                                                        className={i < product.rating ? "text-[#FFB800]" : "text-gray-200 dark:text-white/10"}
                                                    />
                                                ))}
                                            </div>

                                            <div className="flex items-center space-x-6 pt-4 w-full justify-center md:justify-start">
                                                <span className="text-4xl font-medium text-gray-900 dark:text-white">{product.price}</span>
                                                <div className="flex-grow h-[1px] bg-gray-200 dark:bg-white/10 hidden lg:block"></div>
                                            </div>

                                            <div className="flex items-center space-x-4 w-full">
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        onBuyNow(product);
                                                    }}
                                                    className="flex-grow py-5 bg-black dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-[0.4em] hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent dark:hover:text-white active:scale-95 transition-all duration-300 rounded-xl"
                                                >
                                                    {t.buyNow}
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        toggleFavorite(product);
                                                    }}
                                                    className={`p-5 rounded-xl border active:scale-90 transition-all duration-300 ${isFavorite(product.id)
                                                        ? "bg-red-50 dark:bg-red-500/10 border-red-200 text-red-500"
                                                        : "bg-white dark:bg-white/5 border-gray-100 dark:border-white/5 text-gray-400 hover:text-red-400"
                                                        }`}
                                                >
                                                    {isFavorite(product.id) ? <FaHeart size={20} /> : <FaRegHeart size={20} />}
                                                </button>
                                            </div>
                                        </div>

                                        {/* Background Accent */}
                                        <div className="absolute -right-24 -bottom-24 w-64 h-64 bg-avalon-accent/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-avalon-accent/10 transition-colors"></div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;
