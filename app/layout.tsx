import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MemeScope Dashboard',
  description: 'Track newly launched meme coins from Dexscreener'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
