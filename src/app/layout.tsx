import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { ProductModal } from '@/components/ProductModal';
import { CartCheckoutDrawer } from '@/components/CartCheckoutDrawer';

const inter = Inter({
  subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic', 'cyrillic-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Scandi Kids — Скандинавын эко хүүхдийн хувцас, гутал, хэрэгсэл',
  description:
    'Wheat, Mikk-Line, Fabelab зэрэг скандинавын байгальд ээлтэй, дахин боловсруулсан болон органик хөвөн хүүхдийн хувцас, гадуур хувцас, гутал, хоолны хэрэгслийн албан ёсны дэлгүүр.',
  icons: {
    icon: 'https://cdn.zochil.shop/c1529aec-df05-41e1-804a-4fe76ed24bca_t500.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="min-h-screen nordic-pattern text-[#1e2421] antialiased">
        <StoreProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <ProductModal />
          <CartCheckoutDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
