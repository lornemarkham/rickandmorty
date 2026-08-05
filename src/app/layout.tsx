import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rick and Morty Explorer',
  description: 'Starter app wired to the Rick and Morty API',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
