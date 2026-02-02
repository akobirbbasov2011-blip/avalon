import React, { useState, useEffect } from 'react';
import { FaStar, FaRegStar, FaUser, FaCalendarDays } from 'react-icons/fa6';

const ProductReviews = ({ productId, lang, translations, onReviewAdded }) => {
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');
    const [userName, setUserName] = useState('');
    const t = translations[lang] || translations['RU'];

    const labels = {
        RU: {
            title: 'Отзывы покупателей',
            noReviews: 'Оцените товар первым',
            addReview: 'Оставить отзыв',
            namePlaceholder: 'Ваше имя',
            commentPlaceholder: 'Ваш комментарий',
            submit: 'Отправить отзыв',
            rating: 'Ваша оценка',
            success: 'Спасибо за ваш отзыв!',
            error: 'Пожалуйста, заполните все поля и поставьте оценку'
        },
        UZ: {
            title: 'Xaridorlar sharhlari',
            noReviews: 'Mahsulotga birinchi bo\'lib baho bering',
            addReview: 'Sharh qoldirish',
            namePlaceholder: 'Ismingiz',
            commentPlaceholder: 'Sizning sharhingiz',
            submit: 'Sharhni yuborish',
            rating: 'Sizning bahoingiz',
            success: 'Sharhingiz uchun rahmat!',
            error: 'Iltimos, barcha maydonlarni to\'ldiring va baho bering'
        },
        EN: {
            title: 'Customer Reviews',
            noReviews: 'Be the first to review this product',
            addReview: 'Leave a Review',
            namePlaceholder: 'Your Name',
            commentPlaceholder: 'Your Comment',
            submit: 'Submit Review',
            rating: 'Your Rating',
            success: 'Thank you for your review!',
            error: 'Please fill all fields and provide a rating'
        }
    };

    const l = labels[lang] || labels['RU'];

    useEffect(() => {
        const storedReviews = localStorage.getItem(`product_reviews_${productId}`);
        if (storedReviews) {
            setReviews(JSON.parse(storedReviews));
        }
    }, [productId]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!rating || !comment || !userName) {
            alert(l.error);
            return;
        }

        const newReview = {
            id: Date.now(),
            userName,
            rating,
            comment,
            date: new Date().toLocaleDateString(lang === 'UZ' ? 'uz-UZ' : lang === 'RU' ? 'ru-RU' : 'en-US')
        };

        const updatedReviews = [newReview, ...reviews];
        setReviews(updatedReviews);
        localStorage.setItem(`product_reviews_${productId}`, JSON.stringify(updatedReviews));

        if (onReviewAdded) onReviewAdded();

        // Reset form
        setRating(0);
        setComment('');
        setUserName('');
        alert(l.success);
    };

    const renderStars = (count, size = 16, interactive = false) => {
        return (
            <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type={interactive ? "button" : "span"}
                        onClick={() => interactive && setRating(star)}
                        onMouseEnter={() => interactive && setHoverRating(star)}
                        onMouseLeave={() => interactive && setHoverRating(0)}
                        className={`${interactive ? 'cursor-pointer' : ''} transition-all duration-200`}
                    >
                        {star <= (hoverRating || count) ? (
                            <FaStar size={size} className="text-[#FFB800]" />
                        ) : (
                            <FaRegStar size={size} className="text-gray-300 dark:text-white/20" />
                        )}
                    </button>
                ))}
            </div>
        );
    };

    return (
        <div className="mt-24 border-t border-gray-100 dark:border-white/10 pt-16">
            <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-12 uppercase tracking-widest">{l.title}</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Review List */}
                <div className="space-y-8">
                    {reviews.length === 0 ? (
                        <div className="text-gray-400 dark:text-white/40 italic py-10 uppercase text-xs tracking-widest font-bold">
                            {l.noReviews}
                        </div>
                    ) : (
                        reviews.map((review) => (
                            <div key={review.id} className="bg-gray-50 dark:bg-white/5 p-8 rounded-[2rem] border border-gray-100 dark:border-white/5 hover:border-avalon-accent/30 transition-all duration-500 group">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 rounded-full bg-white dark:bg-white/10 flex items-center justify-center text-avalon-accent shadow-lg">
                                            <FaUser size={20} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">{review.userName}</h4>
                                            <div className="flex items-center space-x-3 text-[10px] text-gray-400 dark:text-white/30 uppercase tracking-[0.2em] mt-1 font-bold">
                                                <FaCalendarDays />
                                                <span>{review.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                    {renderStars(review.rating, 14)}
                                </div>
                                <p className="text-gray-600 dark:text-white/60 text-sm leading-relaxed font-light">
                                    {review.comment}
                                </p>
                            </div>
                        ))
                    )}
                </div>

                {/* Add Review Form */}
                <div className="bg-gray-50 dark:bg-white/5 p-10 rounded-[3rem] border border-gray-100 dark:border-white/5">
                    <h3 className="text-xl font-light text-gray-900 dark:text-white mb-8 uppercase tracking-widest">{l.addReview}</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-3">{l.rating}</label>
                            {renderStars(rating, 24, true)}
                        </div>

                        <div className="space-y-4">
                            <input
                                type="text"
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                placeholder={l.namePlaceholder}
                                className="w-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-avalon-accent transition-all dark:text-white"
                            />
                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                placeholder={l.commentPlaceholder}
                                rows="4"
                                className="w-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-avalon-accent transition-all dark:text-white resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-black dark:bg-white text-white dark:text-black py-5 rounded-2xl text-xs font-bold uppercase tracking-[0.5em] hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent dark:hover:text-white transition-all transform hover:-translate-y-1 active:scale-95 shadow-xl"
                        >
                            {l.submit}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ProductReviews;
