import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import StatusBar from '@/components/StatusBar';
import Footer from '@/components/Footer';
import MarqueeBar from '@/components/MarqueeBar';
import PageTransition from '@/components/PageTransition';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'ANSHUL. | Full Stack Engineer',
  description:
    'Anshul Kashyap — Full Stack Engineer. Building robust platforms and scalable systems. Next.js, TypeScript, Node.js, PostgreSQL.',
  keywords: [
    'Anshul Kashyap',
    'Full Stack Developer',
    'Portfolio',
    'Software Engineer',
    'Next.js',
    'TypeScript',
  ],
  authors: [{ name: 'Anshul Kashyap' }],
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  openGraph: {
    title: 'ANSHUL. | Full Stack Engineer',
    description:
      'Engineer by trade. Problem solver by obsession. Building the systems of tomorrow.',
    url: 'https://anshul.is-a.dev',
    siteName: 'ANSHUL.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`${geistSans.variable} antialiased`}
    >
      <body className='min-h-screen flex flex-col bg-bg-primary text-text-primary'>
        <Header />
        <StatusBar />
        <main className='flex-1'>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <MarqueeBar />
      </body>
    </html>
  );
}
