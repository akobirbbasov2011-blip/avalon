import React, { useState, useEffect } from 'react';
import { FaEdit, FaTrash, FaPlus, FaSearch, FaFilter, FaTimes } from 'react-icons/fa';
import { adminDataService } from '../utils/adminDataService';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const [formData, setFormData] = useState({
        title: '',
        article: '',
        category: 'Washing Machines',
        price: '',
        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop'
    });

    useEffect(() => {
        setProducts(adminDataService.getProducts());
    }, []);

    useEffect(() => {
        let result = products;
        if (searchQuery) {
            result = result.filter(p =>
                p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.article.toString().includes(searchQuery)
            );
        }
        if (selectedCategory !== 'All') {
            result = result.filter(p => p.category === selectedCategory);
        }
        setFilteredProducts(result);
    }, [products, searchQuery, selectedCategory]);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            const updated = adminDataService.deleteProduct(id);
            setProducts(updated);
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData({
            title: product.title,
            article: product.article,
            category: product.category,
            price: product.price,
            image: product.image
        });
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingProduct(null);
        setFormData({
            title: '',
            article: '',
            category: 'Washing Machines',
            price: '',
            image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop'
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingProduct) {
            const updated = adminDataService.updateProduct(editingProduct.id, formData);
            setProducts(updated);
        } else {
            const updated = adminDataService.addProduct(formData);
            setProducts(updated);
        }
        setIsModalOpen(false);
    };

    const categories = ['All', 'Washing Machines', 'Refrigerators', 'Vacuum Cleaners', 'Dishwashers'];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Manage Products</h1>
                    <p className="text-gray-400 text-sm">You have {products.length} products in your catalog.</p>
                </div>
                <button
                    onClick={handleAdd}
                    className="flex items-center space-x-3 bg-black text-white px-8 py-4 rounded-2xl hover:bg-zinc-800 transition-all shadow-xl shadow-black/10 active:scale-95"
                >
                    <FaPlus size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Add New Product</span>
                </button>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100/50 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="relative w-full md:w-96">
                    <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search products by name or article..."
                        className="w-full bg-gray-50 border-none rounded-2xl pl-14 pr-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm"
                    />
                </div>
                <div className="flex items-center space-x-4 w-full md:w-auto">
                    <div className="relative group">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="appearance-none px-10 py-4 bg-gray-50 rounded-2xl text-[10px] uppercase tracking-widest font-bold outline-none hover:bg-gray-100 transition-all cursor-pointer"
                        >
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <FaFilter size={10} className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 border-b border-gray-50">
                                <th className="px-8 py-6">Product</th>
                                <th className="px-8 py-6">Category</th>
                                <th className="px-8 py-6">Article</th>
                                <th className="px-8 py-6">Price</th>
                                <th className="px-8 py-6">Stock</th>
                                <th className="px-8 py-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="group hover:bg-gray-50/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-16 h-16 bg-gray-50 rounded-2xl p-2 border border-gray-100 flex items-center justify-center overflow-hidden">
                                                <img src={product.image} alt="" className="max-w-full max-h-full object-contain" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm tracking-tight">{product.title}</p>
                                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">ID: {product.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 bg-gray-50 rounded-full text-gray-500 border border-gray-100">
                                            {product.category}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-medium">{product.article}</td>
                                    <td className="px-8 py-6 text-sm font-bold">{product.price}</td>
                                    <td className="px-8 py-6 text-sm">
                                        <span className="flex items-center text-green-500 font-bold">
                                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                                            In Stock
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="p-3 text-gray-400 hover:text-black hover:bg-gray-50 rounded-xl transition-all"
                                            >
                                                <FaEdit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                            >
                                                <FaTrash size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Product Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden relative border border-gray-100 max-h-[90vh] flex flex-col">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-gray-400 hover:text-black transition-colors z-10">
                            <FaTimes size={24} />
                        </button>

                        <div className="p-12 overflow-y-auto">
                            <h2 className="text-3xl font-bold tracking-tight mb-8">
                                {editingProduct ? 'Edit Product' : 'Add New Product'}
                            </h2>

                            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8" onSubmit={handleSubmit}>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Product Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm"
                                        placeholder="e.g. AVL-WM 6020 S"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Article Number</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.article}
                                        onChange={(e) => setFormData({ ...formData, article: e.target.value })}
                                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm"
                                        placeholder="7-digit article"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm appearance-none"
                                    >
                                        {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Price (USD)</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm"
                                        placeholder="$0.00"
                                    />
                                </div>
                                <div className="md:col-span-2 space-y-4">
                                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Product Image URL</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.image}
                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                        className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-black/5 outline-none transition-all text-sm"
                                        placeholder="https://..."
                                    />
                                </div>

                                <div className="md:col-span-2 flex items-center justify-end space-x-4 mt-12 pt-12 border-t border-gray-50">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-8 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-12 py-5 bg-black text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-2xl hover:bg-zinc-800 shadow-2xl transition-all"
                                    >
                                        {editingProduct ? 'Update Product' : 'Save Product'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;
