import { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate, useParams } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import { translations } from './utils/translations';
import Contact from './components/Contact';
import Newsletter from './components/Newsletter';
import Products from './components/Products';
import Footer from './components/Footer';
import HomeBanners from './components/HomeBanners';
import NavSection from './components/NavSection';
import ContactsPage from './components/ContactsPage';
import PaymentModal from './components/PaymentModal';
import { searchMapping } from './utils/searchMapping';
import FavoritesPage from './components/FavoritesPage';
import ProductDetail from './components/ProductDetail';
import FeaturedProducts from './components/FeaturedProducts';
import RegistrationPage from './components/RegistrationPage';
import OrderStatus from './components/OrderStatus';
import InstallmentModal from './components/InstallmentModal';

// Admin Imports
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/Dashboard';
import AdminProducts from './admin/Products';
import AdminOrders from './admin/Orders';
import AdminUsers from './admin/Users';
import AdminAnalytics from './admin/Analytics';
import AdminSettings from './admin/Settings';
import AdminCategories from './admin/Categories';
import AdminLogin from './admin/Login';
import WelcomeSplash from './components/WelcomeSplash';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}



function App() {
    const [lang, setLang] = useState('RU');
    const [favorites, setFavorites] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [isInstallmentOpen, setIsInstallmentOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [user, setUser] = useState(null);
    const [showWelcome, setShowWelcome] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const savedTheme = localStorage.getItem('avalon_theme');
        if (savedTheme !== null) {
            setIsDarkMode(savedTheme === 'true');
        }
        const savedFavs = localStorage.getItem('avalon_favorites');
        if (savedFavs) {
            try {
                const parsed = JSON.parse(savedFavs);
                if (Array.isArray(parsed)) setFavorites(parsed);
            } catch (e) {
                console.error("Failed to parse favorites", e);
            }
        }

        const savedUser = localStorage.getItem('avalon_user');
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                console.error("Failed to parse user", e);
            }
        }
    }, []);

    useEffect(() => {
        if (isDarkMode) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
        localStorage.setItem('avalon_theme', isDarkMode);
    }, [isDarkMode]);

    useEffect(() => {
        localStorage.setItem('avalon_favorites', JSON.stringify(favorites));
    }, [favorites]);

    useEffect(() => {
        if (user) {
            localStorage.setItem('avalon_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('avalon_user');
        }
    }, [user]);

    const handleGoHome = () => {
        setSelectedCategory(null);
        navigate('/');
    };

    const toggleFavorite = (product) => {
        setFavorites(prev => {
            const isFav = prev.find(p => p.id === product.id);
            if (isFav) return prev.filter(p => p.id !== product.id);
            return [...prev, product];
        });
    };

    const toggleTheme = () => setIsDarkMode(prev => !prev);

    const handleBuyNow = (product) => {
        setSelectedProduct(product);
        setIsPaymentOpen(true);
    };

    const handleInstallment = (product) => {
        setSelectedProduct(product);
        setIsInstallmentOpen(true);
    };

    const handleSearch = (query) => {
        const normalizedQuery = query.trim().toLowerCase();
        if (searchMapping[normalizedQuery]) {
            setSelectedCategory(searchMapping[normalizedQuery]);
            navigate('/products');
            setSearchQuery('');
            return true;
        }
        for (const [keyword, category] of Object.entries(searchMapping)) {
            if ((normalizedQuery.includes(keyword) || keyword.includes(normalizedQuery)) && normalizedQuery.length >= 3) {
                setSelectedCategory(category);
                navigate('/products');
                setSearchQuery('');
                return true;
            }
        }
        return false;
    };

    const { pathname } = useLocation();
    const isAdminPath = pathname.startsWith('/admin');

    if (!user && !isAdminPath) {
        return <RegistrationPage onRegister={(userData) => {
            setUser(userData);
            setShowWelcome(true);
        }} lang={lang} translations={translations} />;
    }

    // Show welcome splash after registration
    if (showWelcome) {
        return (
            <WelcomeSplash
                userName={user?.firstName}
                onComplete={() => setShowWelcome(false)}
            />
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-avalon-dark text-black dark:text-white font-sans selection:bg-avalon-accent flex flex-col transition-colors duration-500">
            <ScrollToTop />
            {!isAdminPath && (
                <Header
                    lang={lang}
                    setLang={setLang}
                    favoritesCount={favorites.length}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    onLogoClick={handleGoHome}
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                    isDarkMode={isDarkMode}
                    toggleTheme={toggleTheme}
                    onSearch={handleSearch}
                    user={user}
                    onLogout={() => setUser(null)}
                />
            )}
            <main className={`flex-grow ${isAdminPath ? '' : 'pt-24'}`}>
                <Routes>
                    <Route path="/" element={
                        <>
                            <Hero
                                lang={lang}
                                translations={translations}
                                onViewClick={() => {
                                    setSelectedCategory('washing-machines');
                                    navigate('/products');
                                }}
                                user={user}
                            />
                            <HomeBanners
                                lang={lang}
                                translations={translations}
                                onNavigate={(cat) => {
                                    setSelectedCategory(cat);
                                    navigate('/products');
                                }}
                            />
                            <FeaturedProducts
                                lang={lang}
                                translations={translations}
                                favorites={favorites}
                                toggleFavorite={toggleFavorite}
                                onBuyNow={handleBuyNow}
                            />
                            <Contact lang={lang} translations={translations} />
                        </>
                    } />
                    <Route path="/products" element={
                        <Products
                            lang={lang}
                            translations={translations}
                            favorites={favorites}
                            toggleFavorite={toggleFavorite}
                            searchQuery={searchQuery}
                            selectedCategory={selectedCategory}
                            onBuyNow={handleBuyNow}
                        />
                    } />
                    <Route path="/favorites" element={
                        <FavoritesPage
                            lang={lang}
                            translations={translations}
                            favorites={favorites}
                            toggleFavorite={toggleFavorite}
                            onBuyNow={handleBuyNow}
                        />
                    } />
                    <Route path="/product/:id" element={
                        <ProductDetail
                            lang={lang}
                            translations={translations}
                            favorites={favorites}
                            toggleFavorite={toggleFavorite}
                            onBuyNow={handleBuyNow}
                            onInstallment={handleInstallment}
                        />
                    } />
                    <Route path="/order-status" element={<OrderStatus lang={lang} />} />
                    <Route path="/contacts" element={<ContactsPage lang={lang} translations={translations} />} />
                    <Route path="/:navKey" element={<NavSectionWrapper lang={lang} translations={translations} />} />

                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />} />
                        <Route path="products" element={<AdminProducts />} />
                        <Route path="categories" element={<AdminCategories />} />
                        <Route path="orders" element={<AdminOrders />} />
                        <Route path="users" element={<AdminUsers />} />
                        <Route path="analytics" element={<AdminAnalytics />} />
                        <Route path="settings" element={<AdminSettings />} />
                    </Route>
                </Routes>
                {!isAdminPath && <Newsletter lang={lang} translations={translations} />}
            </main>
            {!isAdminPath && <Footer lang={lang} translations={translations} />}

            <PaymentModal
                isOpen={isPaymentOpen}
                onClose={() => setIsPaymentOpen(false)}
                t={translations[lang] || translations['RU']}
                product={selectedProduct}
            />

            <InstallmentModal
                isOpen={isInstallmentOpen}
                onClose={() => setIsInstallmentOpen(false)}
                product={selectedProduct}
                lang={lang}
            />
        </div>
    );
}

function NavSectionWrapper({ lang, translations }) {
    const { navKey } = useParams();
    const validKeys = ['company', 'news', 'promotions', 'service', 'delivery', 'showrooms'];
    if (validKeys.includes(navKey)) {
        return <NavSection navKey={navKey} lang={lang} translations={translations} />;
    }
    return null; // Or a 404
}

export default App;
