import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ATX AppForge — AI-Powered Application Development Platform',
  description: 'Turn ideas into full-stack software applications with intelligent AI planning, visual studio editing, database generation, and one-click publishing.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-brand-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
