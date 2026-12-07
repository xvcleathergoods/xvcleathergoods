import Link from "next/link";
import Image from "next/image";

const links = [
  ["Our Story", "/"],
  ["Catalog", "/catalog"],
  ["Custom & bulk", "/custom-orders"],
  ["Contact", "/contact"],
];

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="XVC Leather Goods home">
        <Image className="brand-mark" src="/images/xvc-logo.png" alt="" width={64} height={64} priority />
        <span className="brand-type"><span className="brand-name">XVC</span><span className="brand-subtitle">LEATHER GOODS</span></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <Link href={href} key={href}>{label}</Link>
        ))}
      </nav>
      <Link className="header-cta" href="/custom-orders">Request a quote <span aria-hidden="true">↗</span></Link>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <Link href="/">Our Story</Link>
        <Link href="/catalog">Catalog</Link>
        <Link href="/custom-orders">Quote <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="brand footer-brand" href="/">
          <Image className="brand-mark" src="/images/xvc-logo.png" alt="" width={58} height={58} />
          <span className="brand-type"><span className="brand-name">XVC</span><span className="brand-subtitle">LEATHER GOODS</span></span>
        </Link>
        <p>Every design is original and handmade, crafted with genuine, high-quality leather.</p>
        <Link className="text-link light-link" href="/custom-orders">Start a bulk order <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="footer-bottom">
        <span>Manufacturing our unique pieces since 2012</span>
        <div className="footer-links">
          <Link href="/">Our Story</Link>
          <Link href="/catalog">Catalog</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <span>© {new Date().getFullYear()} XVC Leather Goods</span>
      </div>
    </footer>
  );
}
