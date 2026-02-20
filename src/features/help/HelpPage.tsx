import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { BookOpen, Link as LinkIcon, HelpCircle, ExternalLink } from 'lucide-react';
import { cn } from '../../utils/cn';

type Tab = 'glossary' | 'references' | 'guide';

export const HelpPage: React.FC = () => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<Tab>('glossary');

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 h-full flex flex-col">
            <header className="mb-8">
                <h1 className="text-3xl font-bold flex items-center gap-3 text-gray-900 mb-2">
                    <HelpCircle className="text-blue-600" size={32} />
                    {t.help.title}
                </h1>
                <p className="text-gray-500 text-lg">{t.help.subtitle}</p>
            </header>

            {/* Tabs Navigation */}
            <div className="flex border-b mb-6 gap-6">
                <button
                    onClick={() => setActiveTab('glossary')}
                    className={cn(
                        "pb-4 font-medium flex items-center gap-2 transition-colors relative",
                        activeTab === 'glossary' ? "text-blue-600" : "text-gray-500 hover:text-gray-800"
                    )}
                >
                    <BookOpen size={18} />
                    {t.help.tabs.glossary}
                    {activeTab === 'glossary' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />}
                </button>
                <button
                    onClick={() => setActiveTab('references')}
                    className={cn(
                        "pb-4 font-medium flex items-center gap-2 transition-colors relative",
                        activeTab === 'references' ? "text-blue-600" : "text-gray-500 hover:text-gray-800"
                    )}
                >
                    <LinkIcon size={18} />
                    {t.help.tabs.references}
                    {activeTab === 'references' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />}
                </button>
                <button
                    onClick={() => setActiveTab('guide')}
                    className={cn(
                        "pb-4 font-medium flex items-center gap-2 transition-colors relative",
                        activeTab === 'guide' ? "text-blue-600" : "text-gray-500 hover:text-gray-800"
                    )}
                >
                    <HelpCircle size={18} />
                    {t.help.tabs.guide}
                    {activeTab === 'guide' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t-full" />}
                </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-auto pr-4">
                {activeTab === 'glossary' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        {Object.entries(t.help.glossary).map(([key, item]) => (
                            <div key={key} className="bg-white p-5 rounded-xl border shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.term}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.def}</p>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'references' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
                        {Object.entries(t.help.references).map(([key, item]) => (
                            <a
                                key={key}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group bg-white p-6 rounded-xl border shadow-sm hover:shadow-md hover:border-blue-200 transition-all flex flex-col h-full"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                                    <ExternalLink size={20} className="text-gray-400 group-hover:text-blue-600" />
                                </div>
                                <p className="text-gray-600 mb-4 flex-1">{item.desc}</p>
                                <div className="text-sm font-mono text-blue-500 truncate bg-blue-50 p-2 rounded">{item.url}</div>
                            </a>
                        ))}
                    </div>
                )}

                {activeTab === 'guide' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300 relative pl-6 before:absolute before:inset-y-0 before:left-2.5 before:w-0.5 before:bg-gray-200">
                        {Object.entries(t.help.guide).map(([key, item]) => (
                            <div key={key} className="relative bg-white p-6 rounded-xl border shadow-sm ml-4">
                                <div className="absolute left-[-2.2rem] top-6 w-4 h-4 rounded-full bg-blue-600 border-4 border-white shadow-sm" />
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HelpPage;
