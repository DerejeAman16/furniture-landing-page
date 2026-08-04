import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/manrope/300.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@/app/globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata = {
  title: {
    default: "Yusra Home | Luxury Furniture in Ethiopia",
    template: "%s | Yusra Home",
  },
  description:
    "Discover luxury furniture and considered interiors from Yusra Home, the first official Ashley Furniture partner in Ethiopia.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-gold px-4 py-3 text-sm font-semibold text-ink transition focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="w-full max-w-full overflow-x-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
