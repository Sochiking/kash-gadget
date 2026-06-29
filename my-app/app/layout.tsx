import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kashmir-Gadgets',
  description: 'A high-end e-commerce platform for premium phones and luxury gadgets in Jammu & Kashmir.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#F8F8F8] text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}