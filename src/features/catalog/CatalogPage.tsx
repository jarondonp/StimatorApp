import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../../components/ui/Button';
import { catalogService } from './catalogService';
import type { CatalogItem, TaxonomyCategory, SizingMethod, ComplexityLevel } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { Plus, Search, Layout, Server, Database, Layers, Workflow, Settings, Terminal, Edit2, Trash2, X, Box, ChevronRight, AlertCircle } from 'lucide-react';

// --- Types & Constants ---
const CATEGORY_CONFIG: Record<string, { dictKey: keyof typeof import('../../i18n/dictionaries').dictionaries['en']['catalog']['categories']; color: string; icon: React.ReactNode; bg: string }> = {
    'UI': { dictKey: 'ui', color: 'text-indigo-700', bg: 'bg-indigo-50', icon: <Layout className="w-5 h-5" /> },
    'API': { dictKey: 'api', color: 'text-emerald-700', bg: 'bg-emerald-50', icon: <Server className="w-5 h-5" /> },
    'DB': { dictKey: 'db', color: 'text-amber-700', bg: 'bg-amber-50', icon: <Database className="w-5 h-5" /> },
    'Integration': { dictKey: 'integration', color: 'text-violet-700', bg: 'bg-violet-50', icon: <Layers className="w-5 h-5" /> },
    'Process': { dictKey: 'process', color: 'text-rose-700', bg: 'bg-rose-50', icon: <Workflow className="w-5 h-5" /> },
    'DevOps': { dictKey: 'devops', color: 'text-slate-700', bg: 'bg-slate-50', icon: <Terminal className="w-5 h-5" /> },
    'default': { dictKey: 'general', color: 'text-gray-700', bg: 'bg-gray-50', icon: <Settings className="w-5 h-5" /> }
};

// --- Modern Modal Component (Using Portal) ---
interface ItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    item?: CatalogItem | null;
    onSave: (item: Partial<CatalogItem>) => void;
}

const ItemModal: React.FC<ItemModalProps> = ({ isOpen, onClose, item, onSave }) => {
    const { t } = useLanguage();
    const [formData, setFormData] = useState<Partial<CatalogItem>>({
        itemType: '',
        category: 'UI',
        baseSize: 0,
        sizingMethod: 'FP',
        complexityLevel: 'Medium'
    });

    useEffect(() => {
        if (isOpen) {
            setFormData(item ? { ...item } : {
                itemType: '',
                category: 'UI',
                baseSize: 0,
                sizingMethod: 'FP',
                complexityLevel: 'Medium'
            });
        }
    }, [isOpen, item]);

    if (!isOpen) return null;

    // Use React Portal to render outside the DOM hierarchy of the parent
    return createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto w-full h-full">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Modal Card */}
            <div className="relative w-full max-w-lg transform overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-gray-200 transition-all animate-in zoom-in-95 duration-200 sm:my-8 z-50">
                {/* Header */}
                <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${item ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                            {item ? <Edit2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 leading-tight">
                                {item ? t.catalog.modal.editTitle : t.catalog.modal.addTitle}
                            </h3>
                            <p className="text-xs text-gray-500 mt-0.5">
                                {item ? t.catalog.modal.editSubtitle : t.catalog.modal.addSubtitle}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-full p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="px-8 py-6 space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">{t.catalog.modal.nameLabel}</label>
                        <input
                            type="text"
                            className="block w-full rounded-xl border-gray-200 bg-gray-50/50 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:bg-white sm:text-sm py-3 px-4 transition-all"
                            placeholder={t.catalog.modal.namePlaceholder}
                            value={formData.itemType}
                            onChange={(e) => setFormData({ ...formData, itemType: e.target.value })}
                            autoFocus
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">{t.catalog.modal.categoryLabel}</label>
                            <div className="relative">
                                <select
                                    className="block w-full rounded-xl border-gray-200 bg-gray-50/50 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:bg-white sm:text-sm py-3 px-4 appearance-none transition-all"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value as TaxonomyCategory })}
                                >
                                    {Object.keys(CATEGORY_CONFIG).filter(k => k !== 'default').map(cat => (
                                        <option key={cat} value={cat}>{t.catalog.categories[CATEGORY_CONFIG[cat].dictKey]}</option>
                                    ))}
                                </select>
                                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">{t.catalog.modal.complexityLabel}</label>
                            <div className="relative">
                                <select
                                    className="block w-full rounded-xl border-gray-200 bg-gray-50/50 shadow-sm focus:border-blue-500 focus:ring-blue-500 focus:bg-white sm:text-sm py-3 px-4 appearance-none transition-all"
                                    value={formData.complexityLevel}
                                    onChange={(e) => setFormData({ ...formData, complexityLevel: e.target.value as ComplexityLevel })}
                                >
                                    <option value="Low">{t.catalog.complexity.low}</option>
                                    <option value="Medium">{t.catalog.complexity.medium}</option>
                                    <option value="High">{t.catalog.complexity.high}</option>
                                </select>
                                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100/50">
                        <div className="flex items-center justify-between mb-3">
                            <label className="block text-sm font-semibold text-blue-900">{t.catalog.modal.estimationLabel}</label>
                            <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">{t.catalog.modal.requiredLabel}</span>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-1">
                                <input
                                    type="number"
                                    min="0"
                                    className="block w-full rounded-lg border-blue-200 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-lg font-bold py-2 px-3 text-gray-900"
                                    value={formData.baseSize}
                                    onChange={(e) => setFormData({ ...formData, baseSize: parseFloat(e.target.value) || 0 })}
                                />
                            </div>
                            <div className="w-1/3">
                                <select
                                    className="block w-full rounded-lg border-blue-200 bg-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2.5 px-3"
                                    value={formData.sizingMethod}
                                    onChange={(e) => setFormData({ ...formData, sizingMethod: e.target.value as SizingMethod })}
                                >
                                    <option value="FP">FP</option>
                                    <option value="CFP">CFP</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 px-8 py-5 flex flex-row-reverse gap-3 border-t border-gray-100">
                    <Button
                        onClick={() => onSave(formData)}
                        className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 ring-1 ring-blue-700/10 px-6 py-2.5 rounded-xl font-medium transition-all active:scale-95"
                    >
                        {t.catalog.modal.saveBtn}
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={onClose}
                        className="text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-sm px-6 py-2.5 rounded-xl transition-all"
                    >
                        {t.catalog.modal.cancelBtn}
                    </Button>
                </div>
            </div>
        </div>,
        document.body
    );
};

// --- Main Catalog Page ---
export const CatalogPage: React.FC = () => {
    const { t } = useLanguage();
    const [items, setItems] = useState<CatalogItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<TaxonomyCategory | 'ALL'>('ALL');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<CatalogItem | null>(null);

    useEffect(() => {
        catalogService.getItems().then(setItems).catch(console.error);
    }, []);

    const handleSave = async (itemData: Partial<CatalogItem>) => {
        if (editingItem) {
            const updated = { ...editingItem, ...itemData } as CatalogItem;
            setItems(prev => prev.map(i => i.id === editingItem.id ? updated : i));
            await catalogService.saveItem(updated);
        } else {
            const newItem = { ...itemData, id: `new-${Date.now()}`, complexityDrivers: [] } as CatalogItem;
            setItems(prev => [newItem, ...prev]);
            await catalogService.saveItem(newItem);
        }
        setIsModalOpen(false);
    };

    const handleDelete = async (id: string, name: string) => {
        if (confirm(`${t.catalog.deleteConfirm} "${name}"?`)) {
            setItems(prev => prev.filter(i => i.id !== id));
            await catalogService.deleteItem(id);
        }
    };

    const filteredItems = items.filter(item => {
        const matchesSearch = item.itemType.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50/80 font-sans">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">

                {/* Header with improved hierarchy */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                                {t.catalog.badge}
                            </span>
                            <span className="text-sm font-medium text-gray-400">{t.catalog.breadcrumb}</span>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
                            {t.catalog.title}
                        </h1>
                        <p className="mt-2 text-lg text-gray-500 max-w-2xl">
                            {t.catalog.subtitle}
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <div className="bg-white p-1 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2 px-3">
                            <AlertCircle className="w-4 h-4 text-amber-500" />
                            <span className="text-xs font-medium text-gray-600">{items.length} {t.catalog.activeItems}</span>
                        </div>
                        <Button
                            onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
                            className="bg-gray-900 hover:bg-black text-white shadow-xl shadow-gray-900/10 rounded-xl px-5 py-3 font-semibold transition-all active:scale-95 flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            {t.catalog.newComponent}
                        </Button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

                    {/* Toolbar */}
                    <div className="p-5 border-b border-gray-100 bg-gray-50/30 flex flex-col sm:flex-row gap-4 justify-between items-center backdrop-blur-sm sticky top-0 z-10">
                        <div className="relative w-full max-w-md group">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <Search className="h-4 w-4 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                            </div>
                            <input
                                type="text"
                                className="block w-full rounded-xl border-gray-200 bg-white pl-10 focus:border-blue-500 focus:ring-blue-500 sm:text-sm py-2.5 shadow-sm transition-all"
                                placeholder={t.catalog.searchPlaceholder}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <span className="text-sm font-medium text-gray-500 whitespace-nowrap hidden sm:block">{t.catalog.filterBy}</span>
                            <div className="relative w-full sm:w-48">
                                <select
                                    className="block w-full rounded-xl border-gray-200 bg-white py-2.5 pl-3 pr-10 text-gray-900 focus:ring-2 focus:ring-blue-600 sm:text-sm shadow-sm appearance-none cursor-pointer"
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value as TaxonomyCategory | 'ALL')}
                                >
                                    <option value="ALL">{t.catalog.allCategories}</option>
                                    {Object.keys(CATEGORY_CONFIG).filter(k => k !== 'default').map(cat => (
                                        <option key={cat} value={cat}>{t.catalog.categories[CATEGORY_CONFIG[cat].dictKey]}</option>
                                    ))}
                                </select>
                                <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 rotate-90 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-100">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th scope="col" className="py-4 pl-6 pr-3 text-left text-xs font-bold uppercase tracking-wider text-gray-500">{t.catalog.table.details}</th>
                                    <th scope="col" className="px-3 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-500">{t.catalog.table.infrastructure}</th>
                                    <th scope="col" className="px-3 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-500">{t.catalog.table.size}</th>
                                    <th scope="col" className="px-3 py-4 text-center text-xs font-bold uppercase tracking-wider text-gray-500">{t.catalog.table.complexity}</th>
                                    <th scope="col" className="relative py-4 pl-3 pr-6"><span className="sr-only">{t.catalog.table.actions}</span></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white text-sm">
                                {filteredItems.length > 0 ? (
                                    filteredItems.map((item) => {
                                        const config = CATEGORY_CONFIG[item.category] || CATEGORY_CONFIG['default'];
                                        return (
                                            <tr key={item.id} className="group hover:bg-gray-50/80 transition-all duration-150 ease-in-out">
                                                <td className="py-4 pl-6 pr-3">
                                                    <div className="flex items-center gap-4">
                                                        <div className={`p-2.5 rounded-xl ${config.bg} ${config.color} ring-1 ring-inset ring-black/5 shadow-sm group-hover:scale-105 transition-transform`}>
                                                            {config.icon}
                                                        </div>
                                                        <div>
                                                            <div className="font-semibold text-gray-900">{item.itemType}</div>
                                                            <div className="text-xs text-gray-500 font-mono mt-0.5 opacity-60">ID: {item.id}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-3 py-4">
                                                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${config.bg} ${config.color} ring-black/5`}>
                                                        {t.catalog.categories[config.dictKey]}
                                                    </span>
                                                </td>
                                                <td className="px-3 py-4 text-right">
                                                    <div className="flex flex-col items-end">
                                                        <span className="font-bold text-gray-900 text-base">{item.baseSize}</span>
                                                        <span className="text-[10px] uppercase font-bold text-gray-400">{item.sizingMethod}</span>
                                                    </div>
                                                </td>
                                                <td className="px-3 py-4 text-center">
                                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border
                                                        ${item.complexityLevel === 'High' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                                            item.complexityLevel === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                                                'bg-emerald-50 text-emerald-700 border-emerald-100'
                                                        }`}>
                                                        {item.complexityLevel === 'High' ? t.catalog.complexity.high :
                                                            item.complexityLevel === 'Medium' ? t.catalog.complexity.medium :
                                                                item.complexityLevel === 'Low' ? t.catalog.complexity.low :
                                                                    t.catalog.complexity.standard}
                                                    </span>
                                                </td>
                                                <td className="px-3 py-4 text-right pr-6">
                                                    <div className="flex justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                                        <button
                                                            onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                                                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group/btn"
                                                            title="Edit Configuration"
                                                        >
                                                            <Edit2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(item.id, item.itemType)}
                                                            className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors group/btn"
                                                            title="Delete Item"
                                                        >
                                                            <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-24 text-center">
                                            <div className="mx-auto h-24 w-24 bg-gradient-to-tr from-gray-100 to-gray-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
                                                <Box className="h-10 w-10 text-gray-300" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-gray-900">{t.catalog.emptyState.title}</h3>
                                            <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">
                                                {t.catalog.emptyState.subtitle}
                                            </p>
                                            <Button
                                                variant="outline"
                                                className="mt-8 border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                                                onClick={() => { setSearchTerm(''); setSelectedCategory('ALL'); }}
                                            >
                                                {t.catalog.emptyState.clearBtn}
                                            </Button>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="mt-6 flex justify-between items-center text-xs text-gray-400 px-2">
                    <p>{t.catalog.footer.designed}</p>
                    <p>{t.catalog.footer.compliant}</p>
                </div>
            </div>

            <ItemModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                item={editingItem}
                onSave={handleSave}
            />
        </div>
    );
};

export default CatalogPage;
