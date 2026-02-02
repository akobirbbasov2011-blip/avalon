import { useState, useEffect } from 'react';
import { FaSearch, FaUser, FaHeart, FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa';
import { Link, NavLink } from 'react-router-dom';
import { translations, navKeys } from '../utils/translations';
import { navData } from '../utils/navData';
import RegistrationModal from './RegistrationModal';
import NavContentModal from './NavContentModal';

const Header = ({ lang, setLang, favoritesCount, searchQuery, setSearchQuery, onLogoClick, favorites, toggleFavorite, isDarkMode, toggleTheme, onSearch, user, onLogout }) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isRegisterOpen, setIsRegisterOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const t = translations[lang];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearchClick = () => {
        if (isSearchOpen && searchQuery.trim()) {
            onSearch(searchQuery);
            setIsSearchOpen(false);
        } else {
            setIsSearchOpen(!isSearchOpen);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && searchQuery.trim()) {
            onSearch(searchQuery);
            setIsSearchOpen(false);
        }
    };

    const getPath = (key) => {
        if (key === 'contacts') return '/contacts';
        if (key === 'production') return '/products';
        if (key === 'orderStatus') return '/order-status';
        return `/${key}`;
    };

    return (
        <>
            <header
                className={`flex items-center justify-between px-12 py-4 md:py-6 fixed w-full z-50 top-0 transition-all duration-500 ${isScrolled
                    ? 'bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-lg py-4 text-black dark:text-white'
                    : 'bg-transparent py-8 text-black dark:text-white'
                    }`}
            >
                {/* Logo */}
                <Link
                    to="/"
                    onClick={onLogoClick}
                    className="cursor-pointer select-none relative z-50 hover:opacity-80 transition-opacity"
                >
                    <img src="/logo.png" alt="AVALON" className="h-8 md:h-10 w-auto object-contain" />
                </Link>

                {/* Navigation */}
                <nav className="hidden lg:flex space-x-8 text-xs tracking-wider uppercase opacity-90">
                    {navKeys.map((key) => (
                        <NavLink
                            key={key}
                            to={getPath(key)}
                            className={({ isActive }) => `relative group py-1 transition-colors duration-300 uppercase tracking-wider ${isActive ? 'text-avalon-accent' : ''}`}
                        >
                            {t.nav[key]}
                            <span className={`absolute bottom-0 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-black dark:bg-white' : 'bg-black dark:bg-white'}`}></span>
                        </NavLink>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center space-x-6 text-base relative z-50">
                    {/* Language Switcher */}
                    <div className="relative">
                        <button
                            onClick={() => setIsLangOpen(!isLangOpen)}
                            className="text-sm font-light hover:opacity-100 transition-opacity opacity-80 w-8 h-8 flex items-center justify-center tracking-wide"
                        >
                            {lang.charAt(0) + lang.slice(1).toLowerCase()}
                        </button>

                        <div
                            className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-white dark:bg-avalon-dark-light border border-black/5 dark:border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] rounded-2xl overflow-hidden min-w-[80px] flex flex-col p-1 transition-all duration-300 origin-top ${isLangOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
                        >
                            {['RU', 'EN', 'UZ'].map((l) => (
                                <button
                                    key={l}
                                    onClick={() => {
                                        setLang(l);
                                        setIsLangOpen(false);
                                    }}
                                    className={`w-full py-2.5 text-sm transition-all duration-200 rounded-xl ${lang === l ? 'bg-black dark:bg-white text-white dark:text-black font-medium' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-black dark:hover:text-white'}`}
                                >
                                    {l.charAt(0) + l.slice(1).toLowerCase()}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="relative flex items-center">
                        <div
                            className={`flex items-center transition-all duration-300 overflow-hidden ${isSearchOpen ? 'w-48 opacity-100 mr-2' : 'w-0 opacity-0'
                                }`}
                        >
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={t.search}
                                className={`border rounded-none px-3 py-1 text-xs w-full focus:outline-none transition-colors ${isScrolled
                                    ? 'bg-black/5 dark:bg-white/10 border-black/10 dark:border-white/20 text-black dark:text-white placeholder-black/30 dark:placeholder-white/50'
                                    : 'bg-black/5 dark:bg-white/10 border-black/20 dark:border-white/20 text-black dark:text-white placeholder-black/30 dark:placeholder-white/50'
                                    }`}
                                autoFocus={isSearchOpen}
                            />
                        </div>
                        <button onClick={handleSearchClick} className="hover:opacity-100 opacity-80 transition-opacity">
                            <FaSearch size={14} />
                        </button>
                    </div>

                    <button onClick={() => setIsRegisterOpen(true)} className="flex items-center space-x-2 hover:opacity-100 opacity-80 transition-opacity">
                        <FaUser size={16} />
                        {user && <span className="text-[10px] font-bold uppercase tracking-widest hidden md:block">{user.firstName}</span>}
                    </button>

                    <Link
                        to="/favorites"
                        className="relative hover:opacity-100 opacity-80 transition-opacity"
                    >
                        <FaHeart size={16} />
                        {favoritesCount > 0 && (
                            <span className={`absolute -top-1.5 -right-1.5 text-[8px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center ${isScrolled ? 'bg-black dark:bg-white text-white dark:text-black' : 'bg-black dark:bg-white text-white dark:text-black'}`}>
                                {favoritesCount}
                            </span>
                        )}
                    </Link>

                    <button onClick={toggleTheme} className="hover:opacity-100 opacity-80 transition-opacity">
                        {isDarkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden hover:opacity-100 opacity-80 z-50 relative transition-opacity"
                    >
                        {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div className={`fixed inset-0 bg-white dark:bg-black/95 z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 lg:hidden text-black dark:text-white ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`
            }>
                {
                    navKeys.map((key) => (
                        <NavLink
                            key={key}
                            to={getPath(key)}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={({ isActive }) => `text-2xl font-light uppercase tracking-[0.2em] hover:text-avalon-accent transition-colors ${isActive ? 'text-avalon-accent' : ''}`}
                        >
                            {t.nav[key]}
                        </NavLink>
                    ))
                }
            </div>

            <RegistrationModal
                isOpen={isRegisterOpen}
                onClose={() => setIsRegisterOpen(false)}
                t={t}
                user={user}
                onLogout={() => {
                    onLogout();
                    setIsRegisterOpen(false);
                }}
            />
        </>
    );
};

export default Header;
