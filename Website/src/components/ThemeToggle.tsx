import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const STORAGE_KEY = 'color-scheme';
const FOLLOW_SYSTEM = 'light dark';

function getMeta() {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStored(value: string | null) {
  try {
    if (value === null) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, value);
    }
  } catch {
    // Storage can be blocked; the theme still applies for this page view.
  }
}

function applyScheme(value: string | null) {
  const meta = getMeta();
  if (meta) meta.content = value ?? FOLLOW_SYSTEM;
}

export default function ThemeToggle() {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) applyScheme(readStored());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = () => {
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const current = getMeta()?.content ?? FOLLOW_SYSTEM;
    const renderedDark = current === 'dark' || (current !== 'light' && systemDark);
    const targetDark = !renderedDark;
    const next = targetDark === systemDark ? null : targetDark ? 'dark' : 'light';
    writeStored(next);
    applyScheme(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted hover:bg-subtle hover:text-fg"
    >
      <span className="theme-to-dark">
        <Moon className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="theme-to-light">
        <Sun className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
