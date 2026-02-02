import React, { useState, useEffect } from 'react';
import { FaXmark, FaCalculator, FaCheck } from 'react-icons/fa6';
import PhoneInput from './PhoneInput';

const InstallmentModal = ({ isOpen, onClose, product, lang }) => {
    const [selectedMonths, setSelectedMonths] = useState(12);
    const [monthlyPayment, setMonthlyPayment] = useState(0);
    const [isSuccess, setIsSuccess] = useState(false);
    const [phone, setPhone] = useState('');

    useEffect(() => {
        if (!isOpen) {
            setIsSuccess(false);
            setSelectedMonths(12);
        }
    }, [isOpen]);

    const handleApply = (e) => {
        e.preventDefault();
        setIsSuccess(true);
    };

    const translations = {
        UZ: {
            title: "Bo'lib to'lash kalkulyatori",
            monthly: "oyiga",
            selectPeriod: "To'lov muddatini tanlang:",
            total: "Umumiy summa:",
            apply: "Rasmiylashtirish",
            close: "Yopish"
        },
        RU: {
            title: "Калькулятор рассрочки",
            monthly: "в месяц",
            selectPeriod: "Выберите период оплаты:",
            total: "Общая сумма:",
            apply: "Оформить",
            close: "Закрыть"
        }
    };

    const t = translations[lang] || translations['RU'];

    useEffect(() => {
        if (product && product.price) {
            // Remove non-numeric characters from price string
            const priceValue = parseInt(product.price.replace(/[^0-9]/g, ''));
            // Simple installment logic: 10% interest for 6 months, 20% for 12 months (example)
            let totalWithInterest = priceValue;
            if (selectedMonths === 6) totalWithInterest = priceValue * 1.1;
            if (selectedMonths === 12) totalWithInterest = priceValue * 1.2;

            setMonthlyPayment(Math.round(totalWithInterest / selectedMonths));
        }
    }, [product, selectedMonths]);

    if (!isOpen || !product) return null;

    const formatPrice = (value) => {
        return new Intl.NumberFormat('ru-RU').format(value) + " сум";
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            <div className="relative bg-white dark:bg-[#121212] w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 dark:border-white/10 transform transition-all animate-in fade-in zoom-in duration-300">
                <div className="p-8 md:p-10">
                    <div className="flex justify-between items-start mb-8">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-2xl bg-avalon-accent/10 flex items-center justify-center text-avalon-accent">
                                <FaCalculator size={24} />
                            </div>
                            <div>
                                <h2 className="text-2xl font-light text-gray-900 dark:text-white uppercase tracking-tight">{t.title}</h2>
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">{product.title}</p>
                            </div>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                        >
                            <FaXmark size={24} />
                        </button>
                    </div>

                    <div className="space-y-8">
                        {!isSuccess ? (
                            <>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">{t.selectPeriod}</p>
                                    <div className="grid grid-cols-3 gap-4">
                                        {[3, 6, 12].map((m) => (
                                            <button
                                                key={m}
                                                onClick={() => setSelectedMonths(m)}
                                                className={`py-4 rounded-2xl border-2 transition-all flex flex-col items-center justify-center space-y-1 ${selectedMonths === m
                                                    ? 'border-avalon-accent bg-avalon-accent/5 text-avalon-accent'
                                                    : 'border-gray-100 dark:border-white/5 hover:border-gray-300 dark:hover:border-white/20'
                                                    }`}
                                            >
                                                <span className="text-lg font-bold">{m}</span>
                                                <span className="text-[10px] uppercase tracking-widest font-bold">oy</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-gray-50 dark:bg-white/5 rounded-[2rem] p-8 border border-gray-100 dark:border-white/5">
                                    <div className="flex flex-col items-center text-center">
                                        <span className="text-4xl md:text-5xl font-light tracking-tighter text-gray-900 dark:text-white mb-2">
                                            {formatPrice(monthlyPayment)}
                                        </span>
                                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                                            {t.monthly}
                                        </span>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/10 flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                                        <span className="text-gray-400">{t.total}</span>
                                        <span className="text-gray-900 dark:text-white">{formatPrice(monthlyPayment * selectedMonths)}</span>
                                    </div>
                                </div>

                                <form onSubmit={handleApply} className="space-y-4">
                                    <div className="space-y-4">
                                        <input
                                            required
                                            type="text"
                                            placeholder={lang === 'UZ' ? 'Ismingiz' : 'Ваше имя'}
                                            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-avalon-accent transition-all dark:text-white"
                                        />
                                        <PhoneInput
                                            value={phone}
                                            onChange={setPhone}
                                            lang={lang}
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-black dark:bg-white text-white dark:text-black py-6 rounded-2xl text-xs font-bold uppercase tracking-[0.5em] hover:bg-avalon-accent hover:text-white transition-all transform hover:-translate-y-1 shadow-xl flex items-center justify-center space-x-3"
                                    >
                                        <FaCheck />
                                        <span>{t.apply}</span>
                                    </button>
                                </form>
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center text-center py-10 animate-in fade-in zoom-in duration-500">
                                <div className="w-20 h-20 bg-green-500/10 flex items-center justify-center rounded-full mb-8">
                                    <FaCheck className="text-green-500" size={32} />
                                </div>
                                <h3 className="text-2xl font-light uppercase tracking-wider mb-4">
                                    {lang === 'UZ' ? 'Muvaffaqiyatli!' : 'Успешно!'}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-10 leading-relaxed max-w-xs">
                                    {lang === 'UZ'
                                        ? "Sizning so'rovingiz qabul qilindi. Tez orada operatorimiz siz bilan bog'lanadi."
                                        : "Ваш запрос принят. В ближайшее время наш оператор свяжется с вами."}
                                </p>
                                <button
                                    onClick={onClose}
                                    className="px-10 py-5 border-2 border-black dark:border-white text-black dark:text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all rounded-xl"
                                >
                                    {lang === 'UZ' ? 'Yopish' : 'Закрыть'}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstallmentModal;
