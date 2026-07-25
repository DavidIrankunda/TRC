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
  title: "The Return Celebration (TRC) | Restoring Lives Through God's Purpose",
  description: "The Return Celebration exists to restore people to God's agenda through discipleship, education, economic empowerment and healthy living.",
  keywords: [
    "The Return Celebration",
    "Christian Ministry",
    "Discipleship",
    "Christian Education",
    "Community Transformation",
    "Faith Based Organization"
  ],
  authors: [{ name: "The Return Celebration" }],
  openGraph: {
    title: "The Return Celebration (TRC) | Restoring Lives Through God's Purpose",
    description: "The Return Celebration exists to restore people to God's agenda through discipleship, education, economic empowerment and healthy living.",
    url: "https://thereturncelebration.org",
    siteName: "The Return Celebration (TRC)",
    images: [
      {
        url: "https://res.cloudinary.com/dodxlcehh/image/upload/v1784979823/TRC_hbytj4.png",
        width: 800,
        height: 800,
        alt: "The Return Celebration Logo",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Return Celebration (TRC) | Restoring Lives Through God's Purpose",
    description: "The Return Celebration exists to restore people to God's agenda through discipleship, education, economic empowerment and healthy living.",
    images: ["https://res.cloudinary.com/dodxlcehh/image/upload/v1784979823/TRC_hbytj4.png"],
  },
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "The Return Celebration",
  "alternateName": "TRC",
  "url": "https://thereturncelebration.org",
  "logo": "https://res.cloudinary.com/dodxlcehh/image/upload/v1784979823/TRC_hbytj4.png",
  "email": "info@thereturncelebration.org",
  "description": "The Return Celebration exists to restore people to God's agenda through discipleship, education, economic empowerment and healthy living.",
  "slogan": "Because Every Return Deserves A Celebration",
  "department": [
    {
      "@type": "Organization",
      "name": "Fellowship Department",
      "description": "Restoring people into a living relationship with God through worship, discipleship, biblical teaching and Christian community."
    },
    {
      "@type": "Organization",
      "name": "Education Department",
      "description": "Equipping individuals with knowledge, character, and practical skills preparing them for lifelong success."
    },
    {
      "@type": "Organization",
      "name": "Economic Development Department",
      "description": "Equipping individuals and families to become financially responsible, productive, and self-reliant."
    },
    {
      "@type": "Organization",
      "name": "Body As God's Temple Department",
      "description": "Promoting healthy living, compassionate care, elderly care, and community wellbeing."
    }
  ]
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="bg-white text-charcoal font-sans antialiased overflow-x-hidden selection:bg-primary/20 selection:text-primary">
        {children}
      </body>
    </html>
  );
}
