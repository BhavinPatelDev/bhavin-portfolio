import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Unbounded } from 'next/font/google';
import { person } from '@/lib/content';
import './globals.css';

const display = Unbounded({ subsets: ['latin'], weight: ['700'], variable: '--font-display' });
const text = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-text' });

const title = `${person.name}, ${person.role}`;
const description = `${person.role} in ${person.place}. CI/CD pipelines, infrastructure as code and secure cloud workloads on Azure, AWS and GCP.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website' },
  appleWebApp: { capable: true, title: 'Bhavin', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#08090d',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
