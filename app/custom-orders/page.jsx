import Link from "next/link";
import { QuoteForm } from "../quote-form";

export const metadata = { title: "Custom and bulk orders" };

export default function CustomOrdersPage() {
  return (
    <>
      <section className="page-intro page-intro-warm">
        <div className="shell">
          <p className="eyebrow"><span className="eyebrow-line"></span> OUR CUSTOMIZED SERVICES</p>
          <h1>You design.<br /><em>We create.</em></h1>
          <p>High-quality leather goods for private companies, startups, and established brands. We cater bulk orders for businesses, corporates, clients, retailers, and organizations.</p>
          <Link className="button button-dark" href="#quote-form">Request a quote <span aria-hidden="true">↓</span></Link>
        </div>
      </section>
      <section className="order-benefits shell">
        <div><span className="benefit-number">01</span><h2>Custom services</h2><p>Share your design idea with XVC. The team will discuss what can be created for your project.</p></div>
        <div><span className="benefit-number">02</span><h2>Bulk orders</h2><p>For businesses, corporates, clients, retailers, and organizations.</p></div>
        <div><span className="benefit-number">03</span><h2>Handmade leather goods</h2><p>Original designs crafted with genuine, high-quality leather.</p></div>
      </section>
      <section className="quote-section" id="quote-form">
        <div className="shell quote-layout">
          <div className="quote-intro"><p className="eyebrow light-eyebrow"><span className="eyebrow-line"></span> START A CONVERSATION</p><h2>Tell us what<br /><em>you have in mind.</em></h2><p>Share a few details about your project and your email app will open with a prepared message to XVC Leather Goods.</p></div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
