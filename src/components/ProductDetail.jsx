import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaStar, FaArrowLeft, FaChevronDown, FaChevronUp } from 'react-icons/fa6';
import { productsData } from '../utils/productsData';
import ProductReviews from './ProductReviews';

const ProductDetail = ({ lang, translations, favorites, toggleFavorite, onBuyNow, onInstallment }) => {
    const { id } = useParams();
    const t = translations[lang] || translations['RU'];
    const product = productsData.find(p => p.id === parseInt(id));
    const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
    const [isCharacteristicsOpen, setIsCharacteristicsOpen] = useState(true);
    const [avgRating, setAvgRating] = useState(product?.rating || 0);
    const [reviewCount, setReviewCount] = useState(0);

    useEffect(() => {
        if (product) {
            const storedReviews = localStorage.getItem(`product_reviews_${product.id}`);
            if (storedReviews) {
                const reviews = JSON.parse(storedReviews);
                if (reviews.length > 0) {
                    const total = reviews.reduce((acc, rev) => acc + rev.rating, 0);
                    setAvgRating(Math.round(total / reviews.length));
                    setReviewCount(reviews.length);
                }
            }
        }
    }, [id, product]);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-avalon-dark text-gray-900 dark:text-white">
                <h2 className="text-3xl font-light mb-6">Product not found</h2>
                <Link to="/products" className="text-avalon-accent hover:underline uppercase tracking-widest text-sm">{t.backToCatalog}</Link>
            </div>
        );
    }

    const isFavorite = favorites.some(p => p.id === product.id);

    const updateReviewsInfo = () => {
        const storedReviews = localStorage.getItem(`product_reviews_${product.id}`);
        if (storedReviews) {
            const reviews = JSON.parse(storedReviews);
            if (reviews.length > 0) {
                const total = reviews.reduce((acc, rev) => acc + rev.rating, 0);
                setAvgRating(Math.round(total / reviews.length));
                setReviewCount(reviews.length);
            }
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-avalon-dark transition-colors duration-500 pt-32 pb-24">
            <div className="container mx-auto px-6 md:px-12 max-w-7xl">
                {/* Back Link */}
                <Link to="/products" className="inline-flex items-center space-x-2 text-gray-400 hover:text-black dark:hover:text-white transition-colors mb-12 uppercase text-[10px] tracking-[0.2em] font-bold">
                    <FaArrowLeft size={10} />
                    <span>{t.backToCatalog}</span>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    {/* Left: Product Images (4 cols) */}
                    <div className="lg:col-span-1 flex flex-col space-y-4 pt-4">
                        {(product.thumbnails || [product.image]).map((thumb, idx) => (
                            <div key={idx} className="aspect-square w-full rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 overflow-hidden p-2">
                                <img src={thumb} alt="thumb" className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal" />
                            </div>
                        ))}
                    </div>

                    <div className="lg:col-span-5">
                        <div className="aspect-square bg-gray-50 dark:bg-white/5 rounded-[3rem] p-12 flex items-center justify-center overflow-hidden border border-gray-100 dark:border-white/5 relative group">
                            <img
                                src={product.image}
                                alt={product.title}
                                className="max-w-full max-h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute top-8 right-8">
                                <button
                                    onClick={() => toggleFavorite(product)}
                                    className={`w-14 h-14 rounded-full flex items-center justify-center active:scale-90 transition-all ${isFavorite ? 'bg-red-500 text-white' : 'bg-white dark:bg-white/10 text-gray-400 shadow-xl'}`}
                                >
                                    {isFavorite ? <FaHeart size={20} /> : <FaRegHeart size={20} />}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right: Product Info (6 cols) */}
                    <div className="lg:col-span-6 flex flex-col space-y-10">
                        <div>
                            <h1 className="text-5xl md:text-6xl font-extralight text-gray-900 dark:text-white mb-4 uppercase tracking-tight">
                                {product.title}
                            </h1>

                            <div className="flex flex-col space-y-4">
                                <div className="flex items-center space-x-2">
                                    <div className="flex space-x-1">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar
                                                key={i}
                                                size={16}
                                                className={i < avgRating ? "text-[#FFB800]" : "text-gray-200 dark:text-white/10"}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-xs text-gray-400 dark:text-white/30 uppercase tracking-widest font-bold border-l border-gray-100 dark:border-white/10 pl-4">
                                        {reviewCount} {lang === 'UZ' ? 'Sharhlar' : 'Reviews'}
                                    </span>
                                </div>

                                <p className="text-xs text-gray-400 font-bold uppercase tracking-[0.3em]">Article: {product.article}</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-8">
                            <p className="text-5xl font-light text-gray-900 dark:text-white tracking-tighter">
                                {product.price}
                            </p>
                            <div className="h-8 w-[1px] bg-gray-200 dark:bg-white/10"></div>
                            <span className="text-green-500 text-xs font-bold uppercase tracking-widest flex items-center">
                                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                                In Stock
                            </span>
                        </div>

                        {/* Expandable Section: Characteristics */}
                        <div className="border-t border-b border-gray-100 dark:border-white/10">
                            <button
                                onClick={() => setIsCharacteristicsOpen(!isCharacteristicsOpen)}
                                className="w-full py-6 flex justify-between items-center group"
                            >
                                <span className="text-xs font-bold uppercase tracking-[0.4em] text-gray-900 dark:text-white group-hover:text-avalon-accent transition-colors">
                                    Product Characteristics
                                </span>
                                {isCharacteristicsOpen ? <FaChevronUp size={14} className="text-gray-400" /> : <FaChevronDown size={14} className="text-gray-400" />}
                            </button>

                            {isCharacteristicsOpen && (
                                <div className="pb-8 animate-in fade-in slide-in-from-top-4 duration-500">
                                    <div className="grid grid-cols-1 gap-1">
                                        {product.characteristics.map((spec, index) => (
                                            <div key={index} className="flex justify-between py-3 border-b border-gray-50 dark:border-white/5 last:border-0 group/row">
                                                <span className="text-xs text-gray-400 uppercase tracking-wider">{spec.label}</span>
                                                <span className="text-xs text-gray-900 dark:text-white font-medium group-hover/row:text-avalon-accent transition-colors">{spec.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 pt-6">
                            <button
                                onClick={() => onBuyNow(product)}
                                className="flex-grow bg-black dark:bg-white text-white dark:text-black py-7 px-12 text-xs font-bold uppercase tracking-[0.5em] hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent dark:hover:text-white transition-all transform hover:-translate-y-1 shadow-2xl active:scale-95 rounded-2xl"
                            >
                                {t.buyNow}
                            </button>
                            <button
                                onClick={() => onInstallment(product)}
                                className="flex-grow bg-transparent border-2 border-black dark:border-white py-7 px-12 text-xs font-bold uppercase tracking-[0.5em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black active:scale-95 transition-all rounded-2xl"
                            >
                                {lang === 'UZ' ? 'Bo\'lib to\'lash' : 'Monthly Payment'}
                            </button>
                        </div>
                    </div>
                </div>
                <ProductReviews productId={product.id} lang={lang} translations={translations} onReviewAdded={updateReviewsInfo} />
            </div>
        </div>
    );
};

export default ProductDetail;
