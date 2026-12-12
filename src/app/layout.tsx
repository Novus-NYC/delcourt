import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/lib/components/navbar";
import Footer from "@/lib/components/footer";
import Motion from "@/lib/components/motion";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  process.env.SITE_URL ||
  (productionHost
    ? "https://" + productionHost
    : "http://localhost:" + (process.env.PORT || 3000));

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Le Succulent | French & West African cooking in Brooklyn",
    template: "%s | Le Succulent",
  },
  description:
    "Chef Mélanie Delcourt is bringing the French and West African cooking of her Park Slope bistro to a new line of refrigerated meals for retailers.",
  openGraph: { siteName: "Le Succulent", type: "website" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
