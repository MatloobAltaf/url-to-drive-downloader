import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  home?: boolean;
}

const navLinkClass = 'rounded-lg px-3 py-2 text-sm font-medium text-muted hover:text-fg';

export default function Header({ home = false }: HeaderProps) {
  const prefix = home ? '' : '/';
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/90 backdrop-blur-md supports-[backdrop-filter]:bg-page/80">
      <a
        href="#content"
        className="sr-only rounded-xl bg-accent px-4 py-2 font-medium text-accent-fg focus:not-sr-only focus:absolute focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex min-w-0 items-center gap-2.5 rounded-lg">
          <img src="/logo.svg" alt="" className="h-8 w-8 shrink-0" />
          <span className="truncate text-base font-semibold tracking-tight text-fg">URL to Drive Downloader</span>
        </a>
        <div className="flex shrink-0 items-center gap-1">
          <div className="hidden items-center sm:flex">
            <a href={`${prefix}#features`} className={navLinkClass}>Features</a>
            <a href={`${prefix}#how-it-works`} className={navLinkClass}>How it Works</a>
            <a href={`${prefix}#use-cases`} className={navLinkClass}>Use Cases</a>
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
