import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Product catalog" };

const groups = [
  { name: "Bags", note: "Original handmade designs.", image: "/images/featured-bag.jpg", alt: "Red leather shoulder bag from XVC's product photography" },
  { name: "Leather goods", note: "Made with genuine, high-quality leather.", image: "/images/green-leather-piece.jpg", alt: "Green leather piece from XVC's product photography" },
  { name: "Bulk order work", note: "Custom services for businesses and organizations.", image: "/images/bulk-leather-pouches.jpg", alt: "A group of brown leather pieces shown in XVC's bulk order reference" },
];

export default function CatalogPage() {
  return (
    <>
      <section className="page-intro shell">
        <p className="eyebrow"><span className="eyebrow-line"></span> THE XVC COLLECTION</p>
        <h1>Leather goods, <em>made by hand.</em></h1>
        <p>Explore bags, wallets, belts, card holders, and accessories. Each design is original and handmade with genuine, high-quality leather.</p>
      </section>
      <section className="catalog-grid shell">
        {groups.map((group, index) => (
          <article className="catalog-card" key={group.name}>
            <div className="catalog-photo"><Image src={group.image} alt={group.alt} fill sizes="(max-width: 760px) 100vw, 33vw" /><span>0{index + 1}</span></div>
            <div className="catalog-card-copy"><div><h2>{group.name}</h2><p>{group.note}</p></div><Link href="/custom-orders" aria-label={`Ask about ${group.name}`} className="round-link">↗</Link></div>
          </article>
        ))}
      </section>
      <section className="catalog-note shell"><p>Looking for a specific piece or a bulk order?</p><Link className="text-link" href="/custom-orders">Request a quote <span aria-hidden="true">↗</span></Link></section>
    </>
  );
}
