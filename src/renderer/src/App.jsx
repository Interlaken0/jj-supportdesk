import { useEffect, useState } from 'react';
import AppShell from './components/AppShell.jsx';
import { resolveTheme } from './theme.js';

const media = window.matchMedia('(prefers-color-scheme: dark)');

export default function App() {
  const [version, setVersion] = useState('');
  const [pref, setPref] = useState('system');

  useEffect(() => {
    window.api.getVersion().then(setVersion);
    window.api.getSetting('ui.theme').then((v) => {
      if (v === 'light' || v === 'dark' || v === 'system') setPref(v);
    });
  }, []);

  const effective = resolveTheme(pref, media.matches);

  useEffect(() => {
    document.documentElement.dataset.theme = effective;
    if (pref !== 'system') return;
    const follow = (e) => {
      document.documentElement.dataset.theme = e.matches ? 'dark' : 'light';
    };
    media.addEventListener('change', follow);
    return () => media.removeEventListener('change', follow);
  }, [effective, pref]);

  const toggle = () => {
    const next = effective === 'dark' ? 'light' : 'dark';
    setPref(next);
    window.api.setSetting({ key: 'ui.theme', value: next });
  };

  return <AppShell version={version} theme={effective} onToggleTheme={toggle} />;
}
