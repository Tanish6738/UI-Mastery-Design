import './globals.css';
import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
    title: 'VANTAGE - Digital Luxury',
    description: 'Premium Design Agency',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
            <body className="antialiased bg-neutral-950 text-neutral-100 selection:bg-neutral-100 selection:text-neutral-950">
                <CustomCursor />
                <Navbar />
                {children}
            </body>
        </html>
    );
}
