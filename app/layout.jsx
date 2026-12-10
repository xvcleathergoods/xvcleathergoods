import "./globals.css";
import { Footer, Header } from "./site-shell";

export const metadata = {
  icons: { icon: "/images/xvc-logo.png" },
  title: {
    default: "XVC Leather Goods | Handcrafted leather goods",
    template: "%s | XVC Leather Goods",
  },
  description:
    "Original handmade leather goods for companies, organizations, and bulk orders. Manufacturing unique pieces since 2012.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
