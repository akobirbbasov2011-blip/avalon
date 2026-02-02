import { FaInstagram, FaTelegram, FaFacebook, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = ({ lang, translations }) => {
    const t = translations[lang] || translations['RU'];

    return (
        <footer className="bg-[#F8F8F9] dark:bg-[#050505] text-gray-500 dark:text-white/40 pt-24 pb-12 border-t border-gray-100 dark:border-white/5 transition-colors duration-500">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link to="/" className="inline-block hover:opacity-80 transition-opacity">
                            <img src="/logo.png" alt="AVALON" className="h-8 md:h-10 w-auto object-contain dark:invert" />
                        </Link>
                        <p className="text-xs leading-relaxed max-w-xs uppercase tracking-wider font-light">
                            {t.detailedText.company.split('. ')[0]}. Experience the future of household excellence.
                        </p>
                    </div>

                    {/* Products */}
                    <div className="space-y-6">
                        <h4 className="text-black dark:text-white text-[10px] uppercase font-bold tracking-[0.3em]">Production</h4>
                        <ul className="space-y-4 text-[10px] uppercase tracking-widest font-bold">
                            <li><Link to="/products" className="hover:text-avalon-accent transition-colors">{t.washingMachines}</Link></li>
                            <li><Link to="/products" className="hover:text-avalon-accent transition-colors">{t.refrigerators}</Link></li>
                            <li><Link to="/products" className="hover:text-avalon-accent transition-colors">{t.vacuumCleaners}</Link></li>
                            <li><Link to="/products" className="hover:text-avalon-accent transition-colors">{t.dishwashers}</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="space-y-6">
                        <h4 className="text-black dark:text-white text-[10px] uppercase font-bold tracking-[0.3em]">{t.nav.service}</h4>
                        <ul className="space-y-4 text-[10px] uppercase tracking-widest font-bold">
                            <li><Link to="/service" className="hover:text-avalon-accent transition-colors">{t.nav.delivery}</Link></li>
                            <li><Link to="/service" className="hover:text-avalon-accent transition-colors">{t.nav.showrooms}</Link></li>
                            <li><Link to="/contacts" className="hover:text-avalon-accent transition-colors">{t.nav.contacts}</Link></li>
                            <li><Link to="/company" className="hover:text-avalon-accent transition-colors">{t.nav.company}</Link></li>
                            <li><Link to="/order-status" className="hover:text-avalon-accent transition-colors">{lang === 'UZ' ? 'Buyurtma holati' : 'Статус заказа'}</Link></li>
                        </ul>
                    </div>

                    {/* Socials & Newsletter */}
                    <div className="space-y-6">
                        <h4 className="text-black dark:text-white text-[10px] uppercase font-bold tracking-[0.3em]">Follow Us</h4>
                        <div className="flex space-x-6">
                            <a href="https://instagram.com/avalon_uz" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors"><FaInstagram size={20} /></a>
                            <a href="https://t.me/avalon_uz" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors"><FaTelegram size={20} /></a>
                            <a href="https://facebook.com/avalon.uz" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors"><FaFacebook size={20} /></a>
                            <a href="https://www.youtube.com/@Artel_Avalon" target="_blank" rel="noopener noreferrer" className="hover:text-black dark:hover:text-white transition-colors"><FaYoutube size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-gray-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                    <div className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-400">
                        &copy; {new Date().getFullYear()} AVALON ELECTRONICS. ALL RIGHTS RESERVED.
                    </div>
                    <div className="flex space-x-8 text-[9px] uppercase tracking-widest font-bold text-gray-400">
                        <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Terms of Service</a>
                        <Link to="/admin/login" className="hover:text-black dark:hover:text-white transition-colors opacity-50 hover:opacity-100">Admin Panel</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
