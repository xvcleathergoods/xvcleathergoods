import Image from "next/image";
import Link from "next/link";

const categories = ["Bags", "Wallets", "Belts", "Card holders", "Accessories"];

export default function HomePage() {
  return (
    <>
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line"></span> XVC LEATHER GOODS · PHILIPPINES</p>
          <h1>Every design is <em>original</em> and handmade.</h1>
          <p className="hero-description">Crafted with genuine, high-quality leather. Manufacturing our unique pieces since 2012.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/catalog">Explore the catalog <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href="/custom-orders">Custom & bulk orders</Link>
          </div>
          <div className="hero-proof">
            <Image src="/images/xvc-logo.png" alt="XVC Leather Goods embossed leather logo" width={70} height={70} />
            <span>Handcrafted leather goods<br />for teams, brands, and organizations</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="A selection of XVC Leather Goods pieces">
          <div className="hero-image-main">
            <Image src="/images/featured-bag.jpg" alt="Red handcrafted leather shoulder bag" fill priority sizes="(max-width: 800px) 100vw, 48vw" />
            <span className="image-index">01 / HANDMADE</span>
          </div>
          <div className="hero-image-small">
            <Image src="/images/green-leather-piece.jpg" alt="Green leather piece from XVC's product photography" fill sizes="(max-width: 800px) 45vw, 18vw" />
          </div>
          <div className="hero-note"><span>Original<br />handmade design</span><span className="note-mark">X</span></div>
        </div>
      </section>

      <section className="category-band">
        <div className="shell category-inner">
          <p className="eyebrow">BROWSE THE COLLECTION</p>
          <div className="category-list">
            {categories.map((category, i) => <Link href="/catalog" key={category}><span>0{i + 1}</span>{category}<b aria-hidden="true">↗</b></Link>)}
          </div>
        </div>
      </section>

      <section className="story-feature shell">
        <div className="story-image">
          <Image src="/images/workshop.jpg" alt="A maker carefully cutting leather at a worktable" fill sizes="(max-width: 800px) 100vw, 50vw" />
          <span className="image-caption">A CLOSER LOOK AT THE MAKING</span>
        </div>
        <div className="story-copy">
          <p className="eyebrow"><span className="eyebrow-line"></span> MADE WITH INTENTION</p>
          <h2>Thoughtfully made. <em>Distinctly yours.</em></h2>
          <p>Every design is original and handmade, crafted with genuine, high-quality leather. Manufacturing our unique pieces since 2012.</p>
          <Link className="text-link" href="/about">Get to know XVC <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <section className="bulk-banner">
        <div className="shell bulk-content">
          <div>
            <p className="eyebrow light-eyebrow"><span className="eyebrow-line"></span> FOR BUSINESSES & ORGANIZATIONS</p>
            <h2>You design.<br /><em>We create.</em></h2>
            <p>We manufacture high-quality leather goods for private companies, startups, and established brands. We cater bulk orders for businesses, corporates, clients, retailers, and organizations.</p>
          </div>
          <Link className="button button-light" href="/custom-orders">Explore custom services <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
