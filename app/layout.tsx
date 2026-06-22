import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ZenX — Computer Science Student & Multi-Disciplinary Creator',
  description: 'Premium personal portfolio of ZenX, Computer Science student, UI designer, video editor, and graphic designer from Nepal. Discover high-quality web experiences and creative digital stories.',
  keywords: ['ZenX', 'ZX', 'Portfolio', 'Computer Science student', 'Frontend Developer', 'UI/UX Designer', 'Video Editor', 'Graphic Designer', 'Nepal', 'Nepal developer'],
  openGraph: {
    title: 'ZenX — Computer Science Student & Multi-Disciplinary Creator',
    description: 'Personal portfolio of ZenX from Nepal. Bridging code, design, and media storytelling.',
    url: 'https://ais-pre-uswqiukogw6xnx4n3j6hsw-919145450220.asia-east1.run.app',
    siteName: 'ZenX Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ZenX — Computer Science Student & Multi-Disciplinary Creator',
    description: 'Personal portfolio of ZenX from Nepal. Bridging code, design, and media storytelling.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="antialiased bg-[#0A0A0A] text-zinc-100 selection:bg-blue-500/20 selection:text-blue-300 overflow-x-hidden min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
