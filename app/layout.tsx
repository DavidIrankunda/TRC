import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: "The Return Celebration (TRC) | Because Every Return Deserves A Celebration",
  description: "Every celebration begins with a return. We exist to restore people to God's purpose through fellowship, education, economic empowerment, and healthy living.",
  icons: {
    icon: [
      { url: "https://res.cloudinary.com/dodxlcehh/image/upload/v1784979823/TRC_hbytj4.png", type: "image/png" }
    ],
    shortcut: "https://res.cloudinary.com/dodxlcehh/image/upload/v1784979823/TRC_hbytj4.png",
    apple: [
      { url: "https://res.cloudinary.com/dodxlcehh/image/upload/v1784979823/TRC_hbytj4.png", sizes: "180x180", type: "image/png" }
    ]
  }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body suppressHydrationWarning className="bg-white text-charcoal font-sans antialiased overflow-x-hidden selection:bg-primary/20 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
