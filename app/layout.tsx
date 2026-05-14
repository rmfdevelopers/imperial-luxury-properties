import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';

const heading = Cormorant_Garamond({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-heading' 
});

const body = DM_Sans({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '700'],
  variable: '--font-body' 
});

export const metadata = {
  title: 'Imperial Luxury Properties | Premium Lagos Real Estate',
  description: 'Redefining the skyline of Lagos through bespoke real estate developments and elite advisory services.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${heading.variable} ${body.variable} bg-primary text-white selection:bg-accent selection:text-primary`}>
        {children}
      </body>
    </html>
  );
}