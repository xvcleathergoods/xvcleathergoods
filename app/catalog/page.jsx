import Image from "next/image";
import Link from "next/link";
import WalletGallery from "../wallet-gallery";

export const metadata = { title: "Product catalog" };

const categories = [
  { name: "Wallets", id: "wallets", items: ["Snap Envelope Pouch", "Zippered Pouch", "Magnetic Snap Flap Pouch", "Clutch Wallet", "Long Wallet", "Bifold Wallet", "Coin Purse"] },
  { name: "Bags", id: "bags", items: ["Wristlet Pouch", "Shoulder Bag / Handbag", "Dopp Kit / Boxy Toiletry Pouch"] },
  { name: "Belts", id: "belts", items: [] },
  { name: "Card Holders", id: "card-holders", items: ["Cardholder"] },
  { name: "Accessories", id: "accessories", items: ["Luggage Tag / ID Holder", "Padfolio / Document Folder", "Snap Folio / Organizer", "Snap Folio / Notebook Cover", "ID Holder", "Key Case / Key Organizer", "Keychain / Key Fob", "Leather Coaster", "Valet Tray", "Leather Portfolio / Document Organizer"] },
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
      <section className="catalog-products shell" aria-labelledby="catalog-products-title">
        <header className="catalog-products-heading">
          <p className="eyebrow"><span className="eyebrow-line"></span> THE COLLECTION</p>
          <h2 id="catalog-products-title">Leather Goods</h2>
        </header>
        <div className="catalog-category-grid">
          {categories.map((category) => (
            <section className={"catalog-category catalog-category-" + category.id} key={category.id} aria-labelledby={"catalog-category-" + category.id}>
              <header className="catalog-category-heading">
                <h3 id={"catalog-category-" + category.id}>{category.name}</h3>
                <span>{category.items.length} {category.items.length === 1 ? "item" : "items"}</span>
              </header>
              {category.items.length ? <ul className="catalog-item-list">{category.items.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="catalog-empty">No belt styles listed yet.</p>}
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