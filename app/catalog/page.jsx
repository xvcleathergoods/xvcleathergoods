import Image from "next/image";
import Link from "next/link";
import WalletGallery from "../wallet-gallery";

export const metadata = { title: "Product catalog" };

const categories = [
  { name: "Bags", id: "bags", items: ["Messenger Bag", "Shoulder Bag", "Toiletry Pouch", "Tote Bags", "3-way Moon Bag", "Sling Bag", "Laptop Bag", "Backpack", "Clear PVC Shoulder Tote"] },
  { name: "Wallets", id: "wallets", items: ["Snap Envelope Pouch", "Zippered Pouch", "Magnetic Snap Flap Pouch", "Clutch Wallet", "Long Wallet", "Bifold Wallet", "Coin Purse", "Clear PVC Wallet"] },
  { name: "Accessories", id: "accessories", items: ["Luggage Tag", "Passport Holder", "Leather Desk Pad", "Notebook Cover", "ID Holder", "Key Case", "Keychain", "Leather Coaster", "Collapsible Valet Tray"] },
  { name: "Belts / Card Holders", id: "belts-card-holders", items: [] },
];

const bulkGroup = { name: "Bulk order work", note: "Custom services for businesses and organizations.", image: "/images/bulk-leather-pouches.jpg", alt: "Leather pieces from XVC bulk order work" };

const walletPhotos = [
  { image: "/images/wallets/wallet-colors.jpg", alt: "Wallets in several colors", label: "Color collection", fit: "contain" },
  { image: "/images/wallets/wallet-green.jpg", alt: "Green wallet with a matching clear pouch", label: "Green" },
  { image: "/images/wallets/wallet-black.jpg", alt: "Black wallet with a matching clear pouch", label: "Black" },
  { image: "/images/wallets/wallet-tan.jpg", alt: "Tan wallet with a matching clear pouch", label: "Tan" },
  { image: "/images/wallets/wallet-brown.jpg", alt: "Brown wallet with a matching clear pouch", label: "Brown" },
];

export default function CatalogPage() {
  return (
    <>
      <section className="page-intro shell">
        <p className="eyebrow"><span className="eyebrow-line"></span> THE XVC COLLECTION</p>
        <h1>Leather goods, <em>made by hand.</em></h1>
        <p>Explore our handmade leather goods by category. Each design is original and made with genuine, high-quality leather.</p>
      </section>
      <section className="catalog-products shell" aria-label="The Collection">
        <header className="catalog-products-heading">
          <p className="eyebrow"><span className="eyebrow-line"></span> THE COLLECTION</p>
        </header>
        <div className="catalog-category-grid">
          {categories.map((category) => (
            <section className={"catalog-category catalog-category-" + category.id} key={category.id} aria-labelledby={"catalog-category-" + category.id}>
              <header className="catalog-category-heading">
                <h3 id={"catalog-category-" + category.id}>{category.name}</h3>
              </header>
              {category.items.length > 0 && <ul className="catalog-item-list">{category.items.map((item) => <li key={item}>{item}</li>)}</ul>}
              {category.id === "wallets" && <div className="catalog-wallet-gallery"><p className="eyebrow"><span className="eyebrow-line"></span> WALLET COLORS</p><WalletGallery photos={walletPhotos} /></div>}
            </section>
          ))}
        </div>
      </section>
      <section className="bulk-work-section shell" aria-labelledby="bulk-work-title">
        <p className="eyebrow"><span className="eyebrow-line"></span> FOR BUSINESSES &amp; ORGANIZATIONS</p>
        <div className="catalog-grid">
          <article className="catalog-card">
            <div className="catalog-photo"><Image src={bulkGroup.image} alt={bulkGroup.alt} fill sizes="(max-width: 760px) 100vw, 33vw" /><span>01</span></div>
            <div className="catalog-card-copy"><div><h2 id="bulk-work-title">{bulkGroup.name}</h2><p>{bulkGroup.note}</p></div><Link href="/custom-orders" aria-label={"Ask about " + bulkGroup.name} className="round-link">↗</Link></div>
          </article>
        </div>
      </section>
      <section className="catalog-note shell"><p>Looking for a specific piece or a bulk order?</p><Link className="text-link" href="/custom-orders">Request a quote <span aria-hidden="true">↗</span></Link></section>
    </>
  );
}