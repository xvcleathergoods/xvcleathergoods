import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Product catalog" };

const groups = [
  { name: "Bags", note: "Original handmade designs.", image: "/images/featured-bag.jpg", alt: "Red leather shoulder bag from XVC's product photography" },
  { name: "Leather goods", note: "Made with genuine, high-quality leather.", image: "/images/green-leather-piece.jpg", alt: "Green leather piece from XVC's product photography" },
];

const bulkGroup = {
  name: "Bulk order work",
  note: "Custom services for businesses and organizations.",
  image: "/images/bulk-leather-pouches.jpg",
  alt: "A group of brown leather pieces shown in XVC's bulk order reference",
};

const walletPhotos = [
  { image: "/images/wallets/wallet-colors.jpg", alt: "Wallets in several colors", group: true },
  { image: "/images/wallets/wallet-green.jpg", alt: "Green wallet with a matching clear pouch" },
  { image: "/images/wallets/wallet-black.jpg", alt: "Black wallet with a matching clear pouch" },
  { image: "/images/wallets/wallet-tan.jpg", alt: "Tan wallet with a matching clear pouch" },
  { image: "/images/wallets/wallet-brown.jpg", alt: "Brown wallet with a matching clear pouch" },
];

export default function CatalogPage() {
  return (
    <>
      <section className="page-intro shell">
        <p className="eyebrow"><span className="eyebrow-line"></span> THE XVC COLLECTION</p>
        <h1>Leather goods, <em>made by hand.</em></h1>
        <p>Explore bags, wallets, belts, card holders, and accessories. Each design is original and handmade with genuine, high-quality leather.</p>
      </section>
      <section className="catalog-products shell" aria-labelledby="catalog-products-title">
        <header className="catalog-products-heading">
          <p className="eyebrow"><span className="eyebrow-line"></span> THE COLLECTION</p>
          <h2 id="catalog-products-title">Leather Goods</h2>
        </header>
        <div className="catalog-grid">
          {groups.map((group, index) => (
            <article className="catalog-card" key={group.name}>
              <div className="catalog-photo"><Image src={group.image} alt={group.alt} fill sizes="(max-width: 760px) 100vw, 50vw" /><span>0{index + 1}</span></div>
              <div className="catalog-card-copy"><div><h2>{group.name}</h2><p>{group.note}</p></div><Link href="/custom-orders" aria-label={`Ask about ${group.name}`} className="round-link">↗</Link></div>
            </article>
          ))}
        </div>
        <section className="wallet-product" aria-labelledby="wallet-product-title">
          <div className="wallet-product-heading">
            <p className="eyebrow"><span className="eyebrow-line"></span> WALLETS</p>
            <h2 id="wallet-product-title">Wallet</h2>
          </div>
          <div className="wallet-gallery">
            {walletPhotos.map((photo) => (
              <div className={`wallet-shot${photo.group ? " wallet-shot-group" : ""}`} key={photo.image}>
                <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw" />
              </div>
            ))}
          </div>
        </section>
      </section>
      <section className="bulk-work-section shell" aria-labelledby="bulk-work-title">
        <p className="eyebrow"><span className="eyebrow-line"></span> FOR BUSINESSES &amp; ORGANIZATIONS</p>
        <div className="catalog-grid">
          <article className="catalog-card">
            <div className="catalog-photo"><Image src={bulkGroup.image} alt={bulkGroup.alt} fill sizes="(max-width: 760px) 100vw, 33vw" /><span>03</span></div>
            <div className="catalog-card-copy"><div><h2 id="bulk-work-title">{bulkGroup.name}</h2><p>{bulkGroup.note}</p></div><Link href="/custom-orders" aria-label={`Ask about ${bulkGroup.name}`} className="round-link">↗</Link></div>
          </article>
        </div>
      </section>
      <section className="catalog-note shell"><p>Looking for a specific piece or a bulk order?</p><Link className="text-link" href="/custom-orders">Request a quote <span aria-hidden="true">↗</span></Link></section>
    </>
  );
}
