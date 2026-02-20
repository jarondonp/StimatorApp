import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileText, Calculator, Settings, LogOut, HelpCircle } from 'lucide-react';
import { cn } from '../../utils/cn';
import styles from './Layout.module.css';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';

export const Layout: React.FC = () => {
    const { t, language, setLanguage } = useLanguage();
    const { user, logout } = useAuth();
    const location = useLocation();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className={styles.container}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <span className={styles.logoIcon}>⚡</span>
                    <span className={styles.logoText}>Stimator</span>
                </div>

                <nav className={styles.nav}>
                    <NavLink to="/" className={({ isActive }) => cn(styles.navItem, isActive && styles.active)}>
                        <LayoutDashboard size={20} />
                        <span>{t.nav.projects}</span>
                    </NavLink>
                    <NavLink to="/catalog" className={({ isActive }) => cn(styles.navItem, isActive && styles.active)}>
                        <FileText size={20} />
                        <span>{t.nav.catalog}</span>
                    </NavLink>
                    <NavLink to="/estimations" className={({ isActive }) => cn(styles.navItem, isActive && styles.active)}>
                        <Calculator size={20} />
                        <span>{t.nav.estimations}</span>
                    </NavLink>
                    <div className={styles.divider} />
                    <NavLink to="/settings" className={({ isActive }) => cn(styles.navItem, isActive && styles.active)}>
                        <Settings size={20} />
                        <span>{t.nav.settings}</span>
                    </NavLink>
                    <NavLink to="/help" className={({ isActive }) => cn(styles.navItem, isActive && styles.active)}>
                        <HelpCircle size={20} />
                        <span>{t.nav.help}</span>
                    </NavLink>
                    <div className="flex gap-2 mb-4 px-4">
                        <button
                            onClick={() => setLanguage('en')}
                            className={`text-xs px-2 py-1 rounded ${language === 'en' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}
                        >
                            EN
                        </button>
                        <button
                            onClick={() => setLanguage('es')}
                            className={`text-xs px-2 py-1 rounded ${language === 'es' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}
                        >
                            ES
                        </button>
                        <button
                            onClick={() => setLanguage('pt')}
                            className={`text-xs px-2 py-1 rounded ${language === 'pt' ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}
                        >
                            PT
                        </button>
                    </div>
                </nav>

                <div className={styles.userProfile}>
                    <div className={styles.userInfo}>
                        <p className={styles.userName} title={user?.displayName || 'User'}>
                            {user?.displayName || 'User Admin'}
                        </p>
                        <p className={styles.userRole} title={user?.email || ''}>
                            {user?.email ? user.email.substring(0, 15) + '...' : 'EPM Lead'}
                        </p>
                    </div>
                    <button className={styles.logoutBtn} title={t.nav.logout} onClick={handleLogout}>
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <h1 className={styles.pageTitle}>
                        {location.pathname === '/' ? t.dashboard.title :
                            location.pathname === '/catalog' ? t.catalog.title :
                                location.pathname === '/estimations' ? t.estimations.title :
                                    location.pathname === '/settings' ? t.nav.settings :
                                        location.pathname === '/help' ? t.nav.help :
                                            location.pathname.includes('/edit') ? t.workspace.title :
                                                'Stimator'}
                    </h1>
                    <div className={styles.actions}>
                        {/* Header Actions (Search, Notifications) can go here */}
                    </div>
                </header>
                <div className={styles.content}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};
