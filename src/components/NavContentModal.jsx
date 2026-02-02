import React from 'react';
import { FaXmark } from 'react-icons/fa6';

const NavContentModal = ({ isOpen, onClose, title, data, lang }) => {
    if (!isOpen || !data) return null;

    const description = data.description[lang] || data.description['RU'];

    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 md:p-12 animate-fade-in"
            onClick={onClose}
        >
            <div
                className="bg-white dark:bg-zinc-900/90 text-black dark:text-white w-full max-w-5xl p-8 relative shadow-2xl rounded-sm border border-gray-200 dark:border-white/10 transition-colors duration-500"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white transition-colors p-2"
                >
                    <FaXmark size={24} />
                </button>

                <div className="flex flex-col space-y-8">
                    <div className="border-b border-gray-100 dark:border-white/20 pb-4">
                        <h2 className="text-3xl font-light uppercase tracking-[0.2em]">{title}</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {data.images.map((img, index) => (
                            <div key={index} className="aspect-video overflow-hidden relative group bg-gray-100 dark:bg-black/20">
                                <img
                                    src={img}
                                    alt={`${title} ${index + 1}`}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-90 group-hover:opacity-100 dark:mix-blend-normal mix-blend-multiply"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="text-gray-600 dark:text-white/80 font-light text-lg leading-relaxed max-w-4xl">
                        {description}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NavContentModal;
