import type { Metadata } from 'next';
import { AppProvider } from '@/context/app-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'ClinIQ by The Bossy Nurse | Nurse-Led Health Tech Insights',
  description: 'Connect with vetted experienced nurses for advisory calls, workflow audits, and clinical insights. Transform your health tech with authentic clinical expertise.',
  keywords: ['nurse advisory', 'healthtech consulting', 'clinical insights', 'workflow optimization', 'nurse experts'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <AppProvider>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
