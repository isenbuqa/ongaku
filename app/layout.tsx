import type {Metadata} from 'next';
import { Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google';
import './globals.css';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  variable: '--font-noto-sans-jp',
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-noto-serif-jp',
});

export const metadata: Metadata = {
  title: 'J-Pop 90s Wrap',
  description: 'A modern, interactive presentation exploring the music and culture of 1990s Japan.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className={`${notoSansJP.variable} ${notoSerifJP.variable} font-sans antialiased bg-theme-bg text-theme-text transition-colors duration-500`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
