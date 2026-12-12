import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import FloatingButtons from "@/components/FloatingButtons";
import Navbar from "@/components/Navbar";
import LocationToggle from "@/components/LocationToggle";
import ScrollAnimations from "@/components/ScrollAnimations";
import Footer from "@/components/Footer";
import PageJsonLd from "@/components/PageJsonLd";
import MindAxisGlobalTracker from "@/components/MindAxisGlobalTracker";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "600", "700"], variable: '--font-playfair' });

export const metadata = {
  title: "Bhawani Machines | Premium Industrial Equipment",
  description: "Manufacturer of Commercial Kitchen Equipment, Food Processing Machines, Packaging Lines, Atta Plants, and Cattle Feed Plants.",
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "revisit-after": "7 days",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap" />
        <PageJsonLd />
        {/* Force non-www HTTPS on production domain */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                if (typeof window !== 'undefined') {
                  var h = window.location.hostname;
                  if (h === 'www.bhawanimachines.com' || (h === 'bhawanimachines.com' && window.location.protocol === 'http:')) {
                    window.location.replace('https://bhawanimachines.com' + window.location.pathname + window.location.search + window.location.hash);
                  }
                }
              })();
            `,
          }}
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-WQLX283BPE"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-WQLX283BPE');
            `,
          }}
        />
      </head>
      <body className={`${inter.className} ${playfair.variable}`}>
        <ScrollAnimations />
        <Navbar />
        <main>{children}</main>
        <LocationToggle />
        <Footer />
        <FloatingButtons />
        <MindAxisGlobalTracker />
      </body>
    </html>
  );
}
