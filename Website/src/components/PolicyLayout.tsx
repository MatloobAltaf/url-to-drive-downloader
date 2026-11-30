import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

export interface PolicySection {
  heading: string;
  content: ReactNode;
}

interface PolicyLayoutProps {
  title: string;
  lastUpdated: string;
  intro?: ReactNode;
  sections: PolicySection[];
}

export default function PolicyLayout({ title, lastUpdated, intro, sections }: PolicyLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="content" className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-fg sm:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted">Last updated: {lastUpdated}</p>
        {intro && <div className="mt-8 space-y-4 text-lg leading-8 text-muted">{intro}</div>}
        {sections.map((section, index) => (
          <section key={section.heading} className="mt-12 border-t border-line pt-10">
            <h2 className="text-2xl font-semibold tracking-tight text-fg">
              {index + 1}. {section.heading}
            </h2>
            <div className="mt-4 space-y-4 leading-7 text-muted [&_a]:rounded [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-accent-hover [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_li]:marker:text-muted">
              {section.content}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  );
}
