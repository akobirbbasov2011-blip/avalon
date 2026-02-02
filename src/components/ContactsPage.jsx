import React from 'react';
import { FaInstagram, FaFacebook, FaYoutube, FaTelegram } from 'react-icons/fa6';

const ContactsPage = ({ lang, translations }) => {
    const t = translations[lang] || translations['RU'];

    const stores = [
        { name: "Avalon Center", address: "Tashkent, Shaykhontokhur district", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&h=250" },
        { name: "Avalon Premium", address: "Tashkent, Chilanzar district", image: "https://images.unsplash.com/photo-1528698791547-c03881eeca93?auto=format&fit=crop&w=400&h=250" },
        { name: "Avalon Gallery", address: "Tashkent, Yunusabad district", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&h=250" },
    ];

    return (
        <section className="py-20 bg-white dark:bg-avalon-dark min-h-screen text-gray-900 dark:text-white transition-all duration-500 ease-in-out">
            <div className="container mx-auto px-6 md:px-12">

                {/* Main Content: Info & Form */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">

                    {/* Left: Contact Info */}
                    <div className="space-y-12 animate-fade-in">
                        <div>
                            <h1 className="text-4xl font-light mb-10 tracking-tight">{t.contactTitle}</h1>

                            <div className="space-y-8">
                                {/* Phone numbers */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-medium opacity-60 uppercase tracking-widest">{t.phoneNumbers}</h4>
                                    <div className="text-lg font-light space-y-1">
                                        <p>+998 55 503 66 66</p>
                                        <p>+998 95 323 70 70</p>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-medium opacity-60 uppercase tracking-widest">{t.emailLabel}</h4>
                                    <p className="text-lg font-light">info@avalon.uz</p>
                                </div>

                                {/* Socials */}
                                <div className="space-y-3">
                                    <h4 className="text-sm font-medium opacity-60 uppercase tracking-widest">{t.socialNetworks}</h4>
                                    <ul className="space-y-3 pt-2">
                                        <li className="flex items-center space-x-3 text-lg font-light hover:text-avalon-accent transition-colors cursor-pointer group">
                                            <FaInstagram className="opacity-60 group-hover:opacity-100" />
                                            <span>Instagram</span>
                                        </li>
                                        <li className="flex items-center space-x-3 text-lg font-light hover:text-avalon-accent transition-colors cursor-pointer group">
                                            <FaFacebook className="opacity-60 group-hover:opacity-100" />
                                            <span>Facebook</span>
                                        </li>
                                        <li className="flex items-center space-x-3 text-lg font-light hover:text-avalon-accent transition-colors cursor-pointer group">
                                            <FaYoutube className="opacity-60 group-hover:opacity-100" />
                                            <span>Youtube</span>
                                        </li>
                                        <li className="flex items-center space-x-3 text-lg font-light hover:text-avalon-accent transition-colors cursor-pointer group">
                                            <FaTelegram className="opacity-60 group-hover:opacity-100" />
                                            <span>Telegram</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Feedback Form */}
                    <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <h2 className="text-4xl font-light mb-10 tracking-tight">{t.feedbackForm}</h2>

                        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-50">{t.yourName}</label>
                                <input
                                    type="text"
                                    className="w-full bg-transparent border border-gray-200 dark:border-white/10 px-4 py-4 text-sm focus:outline-none focus:border-avalon-accent transition-all hover:border-gray-400 dark:hover:border-white/30"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-50">{t.yourPhone}</label>
                                <input
                                    type="tel"
                                    className="w-full bg-transparent border border-gray-200 dark:border-white/10 px-4 py-4 text-sm focus:outline-none focus:border-avalon-accent transition-all hover:border-gray-400 dark:hover:border-white/30"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-50">{t.yourEmail}</label>
                                <input
                                    type="email"
                                    className="w-full bg-transparent border border-gray-200 dark:border-white/10 px-4 py-4 text-sm focus:outline-none focus:border-avalon-accent transition-all hover:border-gray-400 dark:hover:border-white/30"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-50">{t.yourQuestion}</label>
                                <textarea
                                    rows="1"
                                    className="w-full bg-transparent border border-gray-200 dark:border-white/10 px-4 py-4 text-sm focus:outline-none focus:border-avalon-accent transition-all hover:border-gray-400 dark:hover:border-white/30 resize-none"
                                ></textarea>
                            </div>

                            <button className="bg-black dark:bg-white text-white dark:text-black px-12 py-4 uppercase text-[10px] font-bold tracking-[0.3em] hover:bg-avalon-accent hover:text-white dark:hover:bg-avalon-accent transition-all transform hover:-translate-y-1 shadow-lg">
                                {t.send}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Section: Store Addresses */}
                <div className="pt-20 border-t border-gray-100 dark:border-white/5 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                    <h3 className="text-2xl font-light mb-12 tracking-widest uppercase">{t.storeAddresses}</h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {stores.map((store, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="aspect-[16/9] overflow-hidden mb-6 rounded-sm bg-gray-50 dark:bg-white/5">
                                    <img
                                        src={store.image}
                                        alt={store.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                                    />
                                </div>
                                <h4 className="text-lg font-medium mb-1">{store.name}</h4>
                                <p className="text-sm font-light opacity-60">{store.address}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactsPage;
