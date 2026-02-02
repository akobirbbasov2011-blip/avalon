import React, { useState, useEffect } from 'react';
import { FaSearch, FaChevronDown, FaChevronUp, FaTimes } from 'react-icons/fa';

const ProductFilters = ({
    onFilterChange,
    onSearchChange,
    onSortChange,
    lang,
    translations
}) => {
    const t = translations[lang] || translations['RU'];

    // Filter states
    const [searchQuery, setSearchQuery] = useState('');
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedEnergyClasses, setSelectedEnergyClasses] = useState([]);
    const [sortBy, setSortBy] = useState('');

    // UI states
    const [isPriceOpen, setIsPriceOpen] = useState(true);
    const [isBrandOpen, setIsBrandOpen] = useState(true);
    const [isCategoryOpen, setIsCategoryOpen] = useState(true);
    const [isEnergyOpen, setIsEnergyOpen] = useState(true);
    const [isSortOpen, setIsSortOpen] = useState(true);
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    // Available options
    const brands = ['AVALON'];
    const categories = [
        { value: 'washing-machines', label: lang === 'UZ' ? 'Kir yuvish mashinasi' : 'Washing Machines' },
        { value: 'refrigerators', label: lang === 'UZ' ? 'Muzlatgichlar' : 'Refrigerators' },
        { value: 'vacuum-cleaners', label: lang === 'UZ' ? 'Changyutgichlar' : 'Vacuum Cleaners' },
        { value: 'dishwashers', label: lang === 'UZ' ? 'Idish yuvish mashinasi' : 'Dishwashers' }
    ];
    const energyClasses = ['A+++', 'A++', 'A+'];
    const sortOptions = [
        { value: 'price-asc', label: lang === 'UZ' ? 'Arzon → Qimmat' : 'Price: Low to High' },
        { value: 'price-desc', label: lang === 'UZ' ? 'Qimmat → Arzon' : 'Price: High to Low' },
        { value: 'new', label: lang === 'UZ' ? 'Yangi mahsulotlar' : 'New Products' },
        { value: 'top-seller', label: lang === 'UZ' ? 'Top sotilganlar' : 'Top Sellers' }
    ];

    // Live search effect
    useEffect(() => {
        const timer = setTimeout(() => {
            onSearchChange(searchQuery);
        }, 300); // Debounce 300ms
        return () => clearTimeout(timer);
    }, [searchQuery, onSearchChange]);

    // Filter change effect
    useEffect(() => {
        onFilterChange({
            priceRange,
            brands: selectedBrands,
            categories: selectedCategories,
            energyClasses: selectedEnergyClasses
        });
    }, [priceRange, selectedBrands, selectedCategories, selectedEnergyClasses, onFilterChange]);

    // Sort change effect
    useEffect(() => {
        onSortChange(sortBy);
    }, [sortBy, onSortChange]);

    const toggleBrand = (brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    };

    const toggleCategory = (category) => {
        setSelectedCategories(prev =>
            prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
        );
    };

    const toggleEnergyClass = (energyClass) => {
        setSelectedEnergyClasses(prev =>
            prev.includes(energyClass) ? prev.filter(e => e !== energyClass) : [...prev, energyClass]
        );
    };

    const clearAllFilters = () => {
        setSearchQuery('');
        setPriceRange({ min: '', max: '' });
        setSelectedBrands([]);
        setSelectedCategories([]);
        setSelectedEnergyClasses([]);
        setSortBy('');
    };

    const activeFiltersCount =
        selectedBrands.length +
        selectedCategories.length +
        selectedEnergyClasses.length +
        (priceRange.min || priceRange.max ? 1 : 0);

    const FilterSection = ({ title, isOpen, setIsOpen, children }) => (
        <div className="border-b border-gray-100 dark:border-white/10 pb-6 mb-6">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center mb-4 group"
            >
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-900 dark:text-white group-hover:text-avalon-accent transition-colors">
                    {title}
                </h3>
                {isOpen ?
                    <FaChevronUp className="text-gray-400 text-xs" /> :
                    <FaChevronDown className="text-gray-400 text-xs" />
                }
            </button>
            {isOpen && <div className="space-y-3">{children}</div>}
        </div>
    );

    const filterContent = (
        <>
            {/* Live Search */}
            <div className="mb-8">
                <div className="relative">
                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={lang === 'UZ' ? 'Qidirish...' : 'Search products...'}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-avalon-accent/20 transition-all text-gray-900 dark:text-white placeholder-gray-400"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                        >
                            <FaTimes />
                        </button>
                    )}
                </div>
            </div>

            {/* Price Range */}
            <FilterSection title={lang === 'UZ' ? 'NARX' : 'PRICE'} isOpen={isPriceOpen} setIsOpen={setIsPriceOpen}>
                <input
                    type="number"
                    placeholder={lang === 'UZ' ? 'Minimal narx' : 'Min price'}
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-avalon-accent/20 text-gray-900 dark:text-white"
                />
            </FilterSection>

            {/* Brand */}
            <FilterSection title={lang === 'UZ' ? 'BREND' : 'BRAND'} isOpen={isBrandOpen} setIsOpen={setIsBrandOpen}>
                {brands.map(brand => (
                    <label key={brand} className="flex items-center space-x-3 cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand)}
                            onChange={() => toggleBrand(brand)}
                            className="w-5 h-5 rounded border-gray-300 dark:border-white/20 text-avalon-accent focus:ring-avalon-accent/20"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-avalon-accent transition-colors">
                            {brand}
                        </span>
                    </label>
                ))}
            </FilterSection>

            {/* Category */}
            <FilterSection title={lang === 'UZ' ? 'KATEGORIYA' : 'CATEGORY'} isOpen={isCategoryOpen} setIsOpen={setIsCategoryOpen}>
                {categories.map(cat => (
                    <label key={cat.value} className="flex items-center space-x-3 cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={selectedCategories.includes(cat.value)}
                            onChange={() => toggleCategory(cat.value)}
                            className="w-5 h-5 rounded border-gray-300 dark:border-white/20 text-avalon-accent focus:ring-avalon-accent/20"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-avalon-accent transition-colors">
                            {cat.label}
                        </span>
                    </label>
                ))}
            </FilterSection>

            {/* Energy Class */}
            <FilterSection title={lang === 'UZ' ? 'ENERGIYA SARFI' : 'ENERGY CLASS'} isOpen={isEnergyOpen} setIsOpen={setIsEnergyOpen}>
                {energyClasses.map(energy => (
                    <label key={energy} className="flex items-center space-x-3 cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={selectedEnergyClasses.includes(energy)}
                            onChange={() => toggleEnergyClass(energy)}
                            className="w-5 h-5 rounded border-gray-300 dark:border-white/20 text-avalon-accent focus:ring-avalon-accent/20"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-avalon-accent transition-colors">
                            {energy}
                        </span>
                    </label>
                ))}
            </FilterSection>

            {/* Sort */}
            <FilterSection title={lang === 'UZ' ? 'SARALASH' : 'SORT BY'} isOpen={isSortOpen} setIsOpen={setIsSortOpen}>
                {sortOptions.map(option => (
                    <label key={option.value} className="flex items-center space-x-3 cursor-pointer group">
                        <input
                            type="radio"
                            name="sort"
                            checked={sortBy === option.value}
                            onChange={() => setSortBy(option.value)}
                            className="w-5 h-5 border-gray-300 dark:border-white/20 text-avalon-accent focus:ring-avalon-accent/20"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-avalon-accent transition-colors">
                            {option.label}
                        </span>
                    </label>
                ))}
            </FilterSection>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
                <button
                    onClick={clearAllFilters}
                    className="w-full py-4 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-xl text-xs font-bold uppercase tracking-[0.3em] hover:bg-red-100 dark:hover:bg-red-500/20 transition-all active:scale-95"
                >
                    {lang === 'UZ' ? 'Tozalash' : 'Clear All'} ({activeFiltersCount})
                </button>
            )}
        </>
    );

    return (
        <>
            {/* Desktop Filters */}
            <div className="hidden lg:block sticky top-32 bg-white dark:bg-avalon-dark p-8 rounded-3xl border border-gray-100 dark:border-white/10">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-light uppercase tracking-[0.2em] text-gray-900 dark:text-white">
                        {lang === 'UZ' ? 'Filtrlar' : 'Filters'}
                    </h2>
                    {activeFiltersCount > 0 && (
                        <span className="w-6 h-6 bg-avalon-accent text-white rounded-full flex items-center justify-center text-xs font-bold">
                            {activeFiltersCount}
                        </span>
                    )}
                </div>
                {filterContent}
            </div>

            {/* Mobile Filter Button */}
            <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden fixed bottom-8 right-8 z-40 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full shadow-2xl text-xs font-bold uppercase tracking-[0.3em] hover:bg-avalon-accent hover:text-white active:scale-95 transition-all"
            >
                {lang === 'UZ' ? 'Filtrlar' : 'Filters'} {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>

            {/* Mobile Filter Modal */}
            {isMobileFilterOpen && (
                <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
                    <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-avalon-dark overflow-y-auto">
                        <div className="sticky top-0 bg-white dark:bg-avalon-dark border-b border-gray-100 dark:border-white/10 p-6 flex items-center justify-between z-10">
                            <h2 className="text-xl font-light uppercase tracking-[0.2em] text-gray-900 dark:text-white">
                                {lang === 'UZ' ? 'Filtrlar' : 'Filters'}
                            </h2>
                            <button
                                onClick={() => setIsMobileFilterOpen(false)}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
                            >
                                <FaTimes className="text-gray-600 dark:text-gray-400" />
                            </button>
                        </div>
                        <div className="p-6">
                            {filterContent}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductFilters;
