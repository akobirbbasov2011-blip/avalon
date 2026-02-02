import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaBox, FaTimes } from 'react-icons/fa';
import { adminDataService } from '../utils/adminDataService';

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState({ name: '', slug: '' });

    useEffect(() => {
        setCategories(adminDataService.getCategories());
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Delete this category?')) {
            const updated = adminDataService.deleteCategory(id);
            setCategories(updated);
        }
    };

    const handleEdit = (cat) => {
        setEditingCategory(cat);
        setFormData({ name: cat.name, slug: cat.slug });
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingCategory(null);
        setFormData({ name: '', slug: '' });
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingCategory) {
            const updated = adminDataService.updateCategory(editingCategory.id, formData);
            setCategories(updated);
        } else {
            const updated = adminDataService.addCategory(formData);
            setCategories(updated);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Categories</h1>
                    <p className="text-gray-400 text-sm">Organize your appliances into distinct collections.</p>
                </div>
                <button
                    onClick={handleAdd}
                    className="flex items-center space-x-3 bg-black text-white px-8 py-4 rounded-2xl hover:bg-zinc-800 transition-all shadow-xl shadow-black/10 active:scale-95"
                >
                    <FaPlus size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Create Category</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((cat) => (
                    <div key={cat.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100/50 group hover:shadow-xl transition-all duration-500">
                        <div className="flex items-center justify-between mb-8">
                            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-all duration-500 shadow-sm">
                                <FaBox size={20} />
                            </div>
                            <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => handleEdit(cat)}
                                    className="p-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-gray-400 hover:text-black transition-all"
                                >
                                    <FaEdit size={14} />
                                </button>
                                <button
                                    onClick={() => handleDelete(cat.id)}
                                    className="p-3 bg-gray-50 hover:bg-red-50 rounded-xl text-gray-400 hover:text-red-500 transition-all"
                                >
                                    <FaTrash size={14} />
                                </button>
                            </div>
                        </div>
                        <h3 className="text-xl font-bold tracking-tight mb-2">{cat.name}</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-6">Slug: /{cat.slug}</p>

                        <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold tracking-tight">{cat.count}</span>
                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Active Products</span>
                            </div>
                        </div>
                    </div>
                ))}

                <div
                    onClick={handleAdd}
                    className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center space-y-4 hover:border-black/20 hover:bg-white transition-all duration-500 cursor-pointer group"
                >
                    <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-black group-hover:text-white transition-all">
                        <FaPlus />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-black transition-all">New Collection</p>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 relative border border-gray-100">
                        <button onClick={() => setIsModalOpen(false)} className="absolute top-8 right-8 text-gray-400 hover:text-black transition-colors">
                            <FaTimes size={20} />
                        </button>
                        <h2 className="text-2xl font-bold tracking-tight mb-8">
                            {editingCategory ? 'Edit Category' : 'New Category'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category Name</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-black/5"
                                    placeholder="e.g. Smart TVs"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Slug</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                    className="w-full bg-gray-50 border-none rounded-2xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-black/5"
                                    placeholder="e.g. smart-tvs"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full py-5 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-2xl hover:bg-zinc-800 transition-all shadow-xl"
                            >
                                {editingCategory ? 'Update' : 'Create'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminCategories;
