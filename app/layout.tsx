import type { Metadata, Viewport } from 'next';
import { Fraunces, Plus_Jakarta_Sans, Space_Mono } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-fraunces',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-space-mono',
});

export const metadata: Metadata = {
  title: 'School of Physics — JEE & NEET Coaching in Gurgaon | Rahul Mishra',
  description:
    "School of Physics — Gurgaon's 5.0-rated JEE & NEET coaching by Rahul Mishra. Small batches, personal mentorship, weekly tests. Book a free demo class today.",
  openGraph: {
    title: 'School of Physics — JEE & NEET Coaching in Gurgaon | Rahul Mishra',
    description:
      "School of Physics — Gurgaon's 5.0-rated JEE & NEET coaching by Rahul Mishra. Small batches, personal mentorship, weekly tests. Book a free demo class today.",
    type: 'website',
    images: ['/logo.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${spaceMono.variable}`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
