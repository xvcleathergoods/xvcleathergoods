import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Our Story" };

export default function HomePage() {
  return (
    <>
      <section className="page-intro shell">
        <p className="eyebrow"><span className="eyebrow-line"></span> OUR STORY</p>
        <h1>Original by design.<br /><em>Handmade by XVC.</em></h1>
        <p>Every design is original and handmade, crafted with genuine, high-quality leather. Manufacturing our unique pieces since 2012.</p>
      </section>
      <section className="about-layout shell">
        <div className="about-photo"><Image src="/images/workshop.jpg" alt="Leather being measured and cut at a worktable" fill priority sizes="(max-width: 800px) 100vw, 50vw" /></div>
        <div className="about-copy">
          <p className="eyebrow">XVC LEATHER GOODS</p>
          <h2>Made with genuine, high-quality leather.</h2>
          <p>Each design is original and handmade. XVC has been manufacturing unique leather goods since 2012.</p>
          <p>XVC makes bags, wallets, belts, card holders, and accessories for companies, government agencies, and organizations placing bulk orders.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/catalog">Explore the catalog <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/custom-orders">Talk with us about your project</Link>
          </div>
        </div>
      </section>
    </>
  );
}
