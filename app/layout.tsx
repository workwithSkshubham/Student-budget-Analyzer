import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/lib/AppContext';
import { MotionPreference } from '@/components/theme/MotionPreference';
import { ThemeProvider } from '@/components/theme/ThemeContext';

export const metadata: Metadata = {
  title: 'Spendly — Smart Budget for College Students',
  description:
    'Know your safe spend limit every day. Track UPI expenses, manage budgets, and save smarter. Built for Indian college students.',
  keywords: [
    'student budget',
    'college expense tracker',
    'UPI tracking',
    'hostel budget',
    'student savings goals',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint; dark is the default */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.setAttribute('data-theme',localStorage.getItem('student_budget_theme')==='light'?'light':'dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--color-background)] text-[var(--color-text)]">
        <ThemeProvider>
          <AppProvider>
            <MotionPreference>{children}</MotionPreference>
          </AppProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
