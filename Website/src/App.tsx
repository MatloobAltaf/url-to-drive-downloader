import type { LucideIcon } from 'lucide-react';
import { Download, Shield, FolderOpen, FileType, Settings, Layers, Link2 } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import useRevealFallback from './components/useRevealFallback';

interface Item {
  icon?: LucideIcon;
  title: string;
  text: string;
}

const features: Required<Item>[] = [
  { icon: Download, title: 'Direct Download', text: 'Save files from any URL straight to Drive without downloading locally first.' },
  { icon: FileType, title: 'Smart Detection', text: 'Automatic detection of filenames and content types from URLs.' },
  { icon: FolderOpen, title: 'Folder Organization', text: 'Choose any Drive folder as your download destination.' },
  { icon: Settings, title: 'Custom Naming', text: 'Rename files during the download process as needed.' },
  { icon: Shield, title: 'Secure Transfer', text: 'The app only gets access to files it creates and folders you pick.' },
  {
    icon: Layers,
    title: 'Large File Support',
    text: 'Large files are transferred in chunks with live progress. Servers without partial-download support are limited to 50 MB.',
  },
];

const steps: Required<Item>[] = [
  { icon: Link2, title: 'Paste URL', text: 'Enter the direct URL of the file you want to download' },
  { icon: Settings, title: 'Customize', text: 'Optionally rename your file' },
  { icon: FolderOpen, title: 'Select Folder', text: 'Choose your Drive destination' },
  { icon: Download, title: 'Download', text: 'Click to save directly to Drive' },
];

const useCases: Item[] = [
  { title: 'Research Materials', text: 'Save academic papers and research documents directly to Drive' },
  { title: 'Document Archive', text: 'Preserve important online documents and resources' },
  { title: 'Media Collection', text: 'Download media files for projects without local storage' },
  { title: 'Content Backup', text: 'Back up valuable online content to your Drive' },
];

const cardClass = 'reveal rounded-2xl border border-line bg-card p-6';
const iconChipClass = 'mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent';
const h2Class = 'reveal text-3xl font-bold tracking-tight text-fg sm:text-4xl';

function FormMock() {
  const fieldClass = 'rounded-xl border border-line bg-subtle px-3.5 py-3 text-sm';
  const labelClass = 'mb-1.5 block text-xs font-medium text-muted';
  return (
    <div className="w-full max-w-md">
      <a
        href="/app"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the app"
        className="block overflow-hidden rounded-2xl border border-line-strong bg-card shadow-sm hover:border-accent"
      >
        <div aria-hidden="true" className="relative flex items-center gap-3 border-b border-line bg-subtle px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </div>
          <div className="min-w-0 flex-1 truncate rounded-full border border-line bg-card px-3 py-1 text-center text-xs text-muted">
            url-to-drive.matloob.pk/app
          </div>
          <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent">
            Preview
          </span>
        </div>
        <div aria-hidden="true" className="cursor-pointer select-none p-6 sm:p-7">
          <p className="text-lg font-semibold tracking-tight text-fg">Save a file to Drive</p>
          <div className="mt-5 space-y-4">
            <div>
              <span className={labelClass}>File URL</span>
              <div className={`${fieldClass} truncate text-fg`}>https://example.com/files/report.pdf</div>
            </div>
            <div>
              <span className={labelClass}>File name (optional)</span>
              <div className={`${fieldClass} text-muted`}>Use the original name</div>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted">
                Save to: <span className="font-medium text-fg">My Drive</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted">
                <FolderOpen className="h-3.5 w-3.5" />
                Choose folder
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-xl bg-accent/15 px-4 py-3 text-sm font-semibold text-accent">
              <Download className="h-4 w-4" />
              Download to Drive
            </div>
            <div>
              <div className="h-2 overflow-hidden rounded-full border border-line bg-subtle">
                <div className="progress-fill h-full w-[30%] rounded-full bg-accent/50" />
              </div>
              <p className="mt-2 text-xs text-muted">64 MB of 210 MB</p>
            </div>
          </div>
        </div>
      </a>
      <p className="mt-3 text-center text-sm text-muted">A preview of the app. Use Start Downloading to open it.</p>
    </div>
  );
}

function App() {
  useRevealFallback();

  return (
    <div className="min-h-screen">
      <Header home />

      <main id="content">
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-6xl">
              Save any file to Google Drive from its URL
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              Paste a link and the file lands in your Drive without using your device's storage.
            </p>
            <div className="mt-9">
              <a
                href="/app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-transparent bg-accent px-6 py-3.5 text-base font-semibold text-accent-fg hover:bg-accent-hover"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Start Downloading
              </a>
            </div>
          </div>
          <div className="flex lg:justify-end">
            <FormMock />
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className={h2Class}>Key Features</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className={cardClass}>
                <div className={iconChipClass}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-fg">{title}</h3>
                <p className="mt-2 leading-7 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className={h2Class}>How it Works</h2>
          <ol role="list" className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className={cardClass}>
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-medium text-muted">Step {index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-fg">{title}</h3>
                <p className="mt-2 leading-7 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="use-cases" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className={h2Class}>Perfect For</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {useCases.map(({ title, text }) => (
              <div key={title} className={cardClass}>
                <h3 className="text-lg font-semibold tracking-tight text-fg">{title}</h3>
                <p className="mt-2 leading-7 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
