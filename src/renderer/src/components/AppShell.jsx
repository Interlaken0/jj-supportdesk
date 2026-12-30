import { useState } from 'react';
import {
  ListTodo,
  Search,
  BarChart3,
  Settings,
  Sun,
  Moon,
} from 'lucide-react';
import styles from './AppShell.module.css';

const NAV = [
  { id: 'queue', label: 'Queue', icon: ListTodo },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

const PLACEHOLDER_TEXT = {
  queue: 'The prioritised work queue lands here.',
  search: 'Solution search with match explanations lands here.',
  reports: 'Customer and product reports land here.',
  settings: 'Preferences and vocabularies land here.',
};

export default function AppShell({ version, theme, onToggleTheme }) {
  const [view, setView] = useState('queue');

  const navItems = [...NAV, { id: 'settings', label: 'Settings', icon: Settings }];

  return (
    <>
      <header className={styles.header}>
        <span className={styles.brand}>JJ SupportDesk</span>

        <nav className={styles.nav} aria-label="Primary">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`${styles.navItem} ${view === id ? styles.navItemActive : ''}`}
              aria-current={view === id ? 'page' : undefined}
              onClick={() => setView(id)}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        <div className={styles.spacer} />

        <button
          type="button"
          className={styles.themeToggle}
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? (
            <Sun size={16} aria-hidden="true" />
          ) : (
            <Moon size={16} aria-hidden="true" />
          )}
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </header>

      <main className={styles.main}>
        <section className={styles.placeholder}>
          <h2>{view[0].toUpperCase() + view.slice(1)}</h2>
          <p>
            {PLACEHOLDER_TEXT[view]}
            {version ? ` Version ${version}.` : ''}
          </p>
        </section>
      </main>
    </>
  );
}
