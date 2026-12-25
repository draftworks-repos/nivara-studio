import type { Metadata } from 'next';
import { Marcellus, Manrope } from 'next/font/google';
import './globals.css';

const marcellus = Marcellus({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-marcellus',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nivara Studio — Interior Design Studio',
  description:
    'Homes that feel settled from day one. Calm, considered residential interior design, space planning, kitchens, and styling by Nivara Studio.',
  openGraph: {
    title: 'Nivara Studio — Interior Design Studio',
    description:
      'Homes that feel settled from day one. Calm, considered residential interior design, space planning, kitchens, and styling by Nivara Studio.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nivara Studio — Interior Design Studio',
    description:
      'Homes that feel settled from day one. Calm, considered residential interior design, space planning, kitchens, and styling by Nivara Studio.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${marcellus.variable} ${manrope.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-[#F3F2EE] text-[#1F2523] font-sans antialiased overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
