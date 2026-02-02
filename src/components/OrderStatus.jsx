import React, { useState } from 'react';
import { FaMagnifyingGlass, FaBox, FaTruck, FaCheckDouble, FaCircleCheck } from 'react-icons/fa6';

const OrderStatus = ({ lang }) => {
    const [orderId, setOrderId] = useState('');
    const [status, setStatus] = useState(null);

    const translations = {
        UZ: {
            title: "Buyurtma holati",
            subtitle: "Buyurtmangizning holatini bilish uchun ID raqamini kiriting",
            placeholder: "Masalan: #12345",
            check: "Tekshirish",
            orderIdInfo: "Buyurtma ID",
            statusTitle: "Joriy holat",
            steps: [
                { id: 1, title: "Qabul qilindi", desc: "Sizning buyurtmangiz muvaffaqiyatli qabul qilindi" },
                { id: 2, title: "Yetkazilmoqda", desc: "Kuryer buyurtmani sizga yetkazmoqda" },
                { id: 3, title: "Topshirildi", desc: "Buyurtma sizga topshirildi. Rahmat!" }
            ],
            notFound: "Buyurtma topilmadi"
        },
        RU: {
            title: "Статус заказа",
            subtitle: "Введите номер заказа для проверки его состояния",
            placeholder: "Например: #12345",
            check: "Проверить",
            orderIdInfo: "ID заказа",
            statusTitle: "Текущий статус",
            steps: [
                { id: 1, title: "Принят", desc: "Ваш заказ успешно принят" },
                { id: 2, title: "Доставляется", desc: "Курьер доставляет ваш заказ" },
                { id: 3, title: "Вручен", desc: "Заказ вручен вам. Спасибо!" }
            ],
            notFound: "Заказ не найден"
        }
    };

    const t = translations[lang] || translations['RU'];

    const handleCheck = (e) => {
        e.preventDefault();
        if (orderId.trim()) {
            // Mock status logic
            const statuses = [1, 2, 3];
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            setStatus(randomStatus);
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-avalon-dark pt-32 pb-24 transition-colors duration-500">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-extralight text-gray-900 dark:text-white mb-6 uppercase tracking-tight">
                        {t.title}
                    </h1>
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                        {t.subtitle}
                    </p>
                </div>

                <div className="bg-gray-50 dark:bg-white/5 rounded-[3rem] p-12 border border-gray-100 dark:border-white/5 shadow-2xl">
                    <form onSubmit={handleCheck} className="flex flex-col md:flex-row gap-4 mb-12">
                        <div className="relative flex-grow">
                            <FaMagnifyingGlass className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                                placeholder={t.placeholder}
                                className="w-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl py-6 pl-16 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-avalon-accent/50 transition-all font-medium"
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-black dark:bg-white text-white dark:text-black px-12 py-6 rounded-2xl text-xs font-bold uppercase tracking-[0.3em] hover:bg-avalon-accent hover:text-white transition-all transform hover:-translate-y-1"
                        >
                            {t.check}
                        </button>
                    </form>

                    {status && (
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                            <div className="flex items-center justify-between mb-12 border-b border-gray-100 dark:border-white/10 pb-8">
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{t.orderIdInfo}</p>
                                    <p className="text-xl font-bold text-gray-900 dark:text-white">{orderId.startsWith('#') ? orderId : `#${orderId}`}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">{t.statusTitle}</p>
                                    <p className="text-xs font-bold uppercase tracking-widest text-avalon-accent">{t.steps[status - 1].title}</p>
                                </div>
                            </div>

                            <div className="relative">
                                {/* Connection Line */}
                                <div className="absolute top-8 left-8 right-8 h-1 bg-gray-100 dark:bg-white/10 -z-10 hidden md:block">
                                    <div
                                        className="h-full bg-avalon-accent transition-all duration-1000"
                                        style={{ width: `${((status - 1) / 2) * 100}%` }}
                                    ></div>
                                </div>

                                <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-4">
                                    {t.steps.map((step) => {
                                        const isCompleted = step.id <= status;
                                        const isCurrent = step.id === status;

                                        return (
                                            <div key={step.id} className="flex-1 flex flex-row md:flex-col items-center md:text-center group">
                                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 mb-0 md:mb-6 mr-6 md:mr-0 ${isCompleted
                                                        ? 'bg-avalon-accent text-white shadow-[0_0_30px_rgba(var(--accent-rgb),0.3)]'
                                                        : 'bg-white dark:bg-white/5 text-gray-300 border border-gray-100 dark:border-white/10'
                                                    }`}>
                                                    {step.id === 1 && <FaBox size={24} />}
                                                    {step.id === 2 && <FaTruck size={24} />}
                                                    {step.id === 3 && <FaCheckDouble size={24} />}
                                                </div>
                                                <div className="flex flex-col">
                                                    <h3 className={`text-xs font-bold uppercase tracking-widest mb-2 transition-colors duration-500 ${isCompleted ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
                                                        {step.title}
                                                    </h3>
                                                    <p className="text-[10px] text-gray-400 font-medium uppercase leading-relaxed max-w-[200px] md:mx-auto">
                                                        {step.desc}
                                                    </p>
                                                </div>
                                                {isCompleted && (
                                                    <div className="absolute -top-2 -right-2 text-green-500 hidden md:block">
                                                        <FaCircleCheck size={20} className="bg-white dark:bg-[#121212] rounded-full" />
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrderStatus;
