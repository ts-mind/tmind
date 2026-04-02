import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'TeraMind Lab | Research & Development',
  description: 'The Research and Development arm of TService. Showcasing AI interaction with human life, persona development, and breakthrough research publications.',
  keywords: ['AI', 'Research', 'Persona', 'Theta AI', 'TResurrect', 'HahLLM', 'TeraMind'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={outfit.className}>
      <body>
        {children}
      </body>
    </html>
  );
}
