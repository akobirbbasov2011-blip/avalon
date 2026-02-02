import React, { useState, useEffect } from 'react';
import { FaTimes, FaCreditCard, FaCheckCircle } from 'react-icons/fa';

const PaymentModal = ({ isOpen, onClose, t, product }) => {
    const [cardNumber, setCardNumber] = useState('');
    const [error, setError] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setCardNumber('');
            setError('');
            setIsSuccess(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handlePayment = (e) => {
        e.preventDefault();

        // Remove spaces for validation
        const cleanNumber = cardNumber.replace(/\s/g, '');

        if (!/^\d+$/.test(cleanNumber)) {
            setError(t.invalidCardError);
            return;
        }

        if (cleanNumber.length < 16) {
            setError(t.invalidCardError);
            return;
        }

        setError('');
        setIsSuccess(true);
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || '';
        const parts = [];

        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }

        if (parts.length) {
            return parts.join(' ');
        } else {
            return v;
        }
    };

    const handleInputChange = (e) => {
        const formatted = formatCardNumber(e.target.value);
        if (formatted.replace(/\s/g, '').length <= 16) {
            setCardNumber(formatted);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div
                className="bg-white dark:bg-avalon-dark w-full max-w-md relative overflow-hidden shadow-2xl transition-all duration-500 transform scale-100 rounded-[2.5rem] border border-gray-100 dark:border-white/5"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white transition-colors z-10"
                >
                    <FaTimes size={20} />
                </button>

                <div className="p-8 md:p-12">
                    {!isSuccess ? (
                        <>
                            <div className="flex items-center space-x-4 mb-8">
                                <div className="w-14 h-14 bg-gray-50 dark:bg-white/5 flex items-center justify-center rounded-2xl border border-gray-100 dark:border-white/10">
                                    <FaCreditCard className="text-avalon-accent" size={24} />
                                </div>
                                <h2 className="text-2xl font-light uppercase tracking-wider">{t.paymentTitle}</h2>
                            </div>

                            {product && (
                                <div className="mb-8 p-6 bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl">
                                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-2">Selected Product</p>
                                    <p className="text-sm font-medium tracking-tight mb-2">{product.title}</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white leading-none">{product.price}</p>
                                </div>
                            )}

                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                                {t.cardNumberPrompt}
                            </p>

                            <form onSubmit={handlePayment} className="space-y-6">
                                <div>
                                    <label className="block text-[10px] uppercase font-bold tracking-[0.2em] mb-2 opacity-50">
                                        Card Number
                                    </label>
                                    <input
                                        type="text"
                                        value={cardNumber}
                                        onChange={handleInputChange}
                                        placeholder={t.cardNumberPlaceholder}
                                        className={`w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-black dark:focus:border-white transition-all ${error ? 'border-red-500' : ''
                                            }`}
                                    />
                                    {error && <p className="text-red-500 text-[10px] mt-2 uppercase tracking-wider font-bold">{error}</p>}
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-black dark:bg-white text-white dark:text-black py-5 rounded-2xl uppercase text-[10px] font-bold tracking-[0.4em] hover:opacity-90 transition-all duration-300 shadow-xl"
                                >
                                    {t.confirmPayment}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="py-12 flex flex-col items-center justify-center text-center animate-fade-in">
                            <div className="w-20 h-20 bg-green-500/10 flex items-center justify-center rounded-full mb-8">
                                <FaCheckCircle className="text-green-500" size={48} />
                            </div>
                            <h2 className="text-2xl font-light uppercase tracking-wider mb-4">{t.paymentSuccess}</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-10 leading-relaxed max-w-xs">
                                Your order for <strong>{product?.title}</strong> has been received and is being processed.
                            </p>
                            <button
                                onClick={onClose}
                                className="px-10 py-3 border border-black dark:border-white uppercase text-[10px] font-bold tracking-[0.2em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
                            >
                                Close
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PaymentModal;
