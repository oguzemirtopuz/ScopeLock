import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'ScopeLock — Autonomous B2B Scope & Quote Engine',
  description: 'Say goodbye to unread 15-page PDF quotes. AI-driven itemized scope generation, scope creep defense, and 1-click digital client approval.',
  openGraph: {
    title: 'ScopeLock — B2B Scope & Quote Engine',
    description: 'Autonomous scope of work builder and proposal approval portal for modern digital agencies and freelancers.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="dark">
      <body className="bg-zinc-950 text-zinc-100 antialiased min-h-screen flex flex-col">
        <LanguageProvider>
          {children}
          <Toaster richColors position="top-right" theme="dark" />
        </LanguageProvider>
      </body>
    </html>
  );
}
