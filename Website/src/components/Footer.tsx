import { FileText, Mail } from 'lucide-react';

const linkClass = 'flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-muted hover:text-fg';

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p className="text-sm text-muted">&copy; {new Date().getFullYear()} URL to Drive Downloader. All rights reserved.</p>
        <div className="-mx-2 flex flex-wrap gap-x-4">
          <a href="/privacy" className={linkClass}>
            <FileText className="h-4 w-4" aria-hidden="true" />
            Privacy Policy
          </a>
          <a href="/terms" className={linkClass}>
            <FileText className="h-4 w-4" aria-hidden="true" />
            Terms of Service
          </a>
          <a href="mailto:hi@matloob.pk" className={linkClass}>
            <Mail className="h-4 w-4" aria-hidden="true" />
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
