import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { dictionaries } from '../i18n/dictionaries';
import type { Language, Dictionary } from '../i18n/dictionaries';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // Check localStorage or default to 'es' (Spanish) as per user preference
    const [language, setLanguageState] = useState<Language>(() => {
        const stored = localStorage.getItem('stimator_language');
        return (stored === 'en' || stored === 'es' || stored === 'pt') ? stored as Language : 'es';
    });

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('stimator_language', lang);
    };

    const value = {
        language,
        setLanguage,
        t: dictionaries[language]
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
