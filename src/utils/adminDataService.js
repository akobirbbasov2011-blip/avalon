import { productsData } from './productsData';

const INITIAL_CATEGORIES = [
    { id: 1, name: 'Washing Machines', count: 12, slug: 'washing-machines' },
    { id: 2, name: 'Refrigerators', count: 8, slug: 'refrigerators' },
    { id: 3, name: 'Vacuum Cleaners', count: 15, slug: 'vacuum-cleaners' },
    { id: 4, name: 'Dishwashers', count: 6, slug: 'dishwashers' },
    { id: 5, name: 'Freezers', count: 4, slug: 'freezers' },
];

const INITIAL_ORDERS = [
    { id: '#8421', customer: 'John Smith', products: 'AVL-WM 6020 S', total: '$1,299', date: '2026-01-28', status: 'Completed', payment: 'Paid' },
    { id: '#8420', customer: 'Sarah Connor', products: 'AVL-REF 7050 X', total: '$499', date: '2026-01-27', status: 'Pending', payment: 'Unpaid' },
    { id: '#8419', customer: 'Mike Ross', products: 'AVL-VCC 3000 Aura', total: '$2,850', date: '2026-01-27', status: 'Processing', payment: 'Paid' },
    { id: '#8418', customer: 'Harvey Specter', products: 'AVL-DW 800 Premium', total: '$15,400', date: '2026-01-26', status: 'Completed', payment: 'Paid' },
    { id: '#8417', customer: 'Donna Paulsen', products: 'AVL-WM 6020 S x 2', total: '$998', date: '2026-01-25', status: 'Cancelled', payment: 'Refunded' },
];

const INITIAL_USERS = [
    { id: 1, name: 'Admin Avalon', email: 'admin@avalon.uz', phone: '+998 71 200 48 48', role: 'Admin', status: 'Active' },
    { id: 2, name: 'John Smith', email: 'john@example.com', phone: '+998 90 123 45 67', role: 'User', status: 'Active' },
    { id: 3, name: 'Sarah Connor', email: 'sarah@resistance.com', phone: '+998 90 987 65 43', role: 'User', status: 'Blocked' },
    { id: 4, name: 'Mike Ross', email: 'mike@pearsonhardman.com', phone: '+998 91 555 12 34', role: 'User', status: 'Active' },
    { id: 5, name: 'Harvey Specter', email: 'harvey@suits.com', phone: '+998 93 444 00 00', role: 'User', status: 'Active' },
];

const KEYS = {
    PRODUCTS: 'avalon_admin_products',
    CATEGORIES: 'avalon_admin_categories',
    ORDERS: 'avalon_admin_orders',
    USERS: 'avalon_admin_users'
};

const getFromStorage = (key, initial) => {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
};

const saveToStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

export const adminDataService = {
    // Products
    getProducts: () => getFromStorage(KEYS.PRODUCTS, productsData),
    saveProducts: (products) => saveToStorage(KEYS.PRODUCTS, products),
    deleteProduct: (id) => {
        const products = adminDataService.getProducts();
        const updated = products.filter(p => p.id !== id);
        adminDataService.saveProducts(updated);
        return updated;
    },
    addProduct: (product) => {
        const products = adminDataService.getProducts();
        const newProduct = { ...product, id: Date.now() };
        const updated = [newProduct, ...products];
        adminDataService.saveProducts(updated);
        return updated;
    },
    updateProduct: (id, updatedData) => {
        const products = adminDataService.getProducts();
        const updated = products.map(p => p.id === id ? { ...p, ...updatedData } : p);
        adminDataService.saveProducts(updated);
        return updated;
    },

    // Categories
    getCategories: () => getFromStorage(KEYS.CATEGORIES, INITIAL_CATEGORIES),
    saveCategories: (categories) => saveToStorage(KEYS.CATEGORIES, categories),
    deleteCategory: (id) => {
        const categories = adminDataService.getCategories();
        const updated = categories.filter(c => c.id !== id);
        adminDataService.saveCategories(updated);
        return updated;
    },
    addCategory: (category) => {
        const categories = adminDataService.getCategories();
        const newCat = { ...category, id: Date.now(), count: 0 };
        const updated = [...categories, newCat];
        adminDataService.saveCategories(updated);
        return updated;
    },
    updateCategory: (id, updatedData) => {
        const categories = adminDataService.getCategories();
        const updated = categories.map(c => c.id === id ? { ...c, ...updatedData } : c);
        adminDataService.saveCategories(updated);
        return updated;
    },

    // Orders
    getOrders: () => getFromStorage(KEYS.ORDERS, INITIAL_ORDERS),
    saveOrders: (orders) => saveToStorage(KEYS.ORDERS, orders),
    updateOrderStatus: (id, status) => {
        const orders = adminDataService.getOrders();
        const updated = orders.map(o => o.id === id ? { ...o, status } : o);
        adminDataService.saveOrders(updated);
        return updated;
    },

    // Users
    getUsers: () => getFromStorage(KEYS.USERS, INITIAL_USERS),
    saveUsers: (users) => saveToStorage(KEYS.USERS, users),
    deleteUser: (id) => {
        const users = adminDataService.getUsers();
        const updated = users.filter(u => u.id !== id);
        adminDataService.saveUsers(updated);
        return updated;
    },
    toggleUserStatus: (id) => {
        const users = adminDataService.getUsers();
        const updated = users.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Blocked' : 'Active' } : u);
        adminDataService.saveUsers(updated);
        return updated;
    }
};
