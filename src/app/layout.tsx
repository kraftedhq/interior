import FloatingNav from '@/components/FloatingNav';
import Footer from '@/components/Footer';
import InitialLoader from '@/components/InitialLoader';
import SmoothScroll from '@/components/SmoothScroll';
import type { Metadata } from 'next';
import { Urbanist } from 'next/font/google';

import './globals.css';

const sans = Urbanist({ variable: '--font-sans', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Xtian Architects — Architecture Practice in Kampala',
  description:
    'Xtian Architects is a Kampala-based architecture practice designing thoughtful, enduring buildings across Uganda and East Africa.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#ffffff] text-[#1a1a19]">
        <InitialLoader />
        <SmoothScroll />
        <FloatingNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
