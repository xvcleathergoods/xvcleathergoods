import Link from "next/link";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="page-intro shell">
        <p className="eyebrow"><span className="eyebrow-line"></span> CONTACT XVC</p>
        <h1>We’d love to hear<br /><em>what you have in mind.</em></h1>
        <p>Get in touch about products, custom services, or a bulk order.</p>
      </section>
      <section className="contact-grid shell">
        <a className="contact-card" href="tel:+639270477018"><span className="contact-kicker">CALL</span><h2>0927 047 7018</h2><span className="contact-arrow">↗</span></a>
        <a className="contact-card" href="mailto:xvcleathergoods@gmail.com"><span className="contact-kicker">EMAIL</span><h2>xvcleathergoods@gmail.com</h2><span className="contact-arrow">↗</span></a>
        <a className="contact-card" href="https://www.instagram.com/xvc.leather.goods/" target="_blank" rel="noreferrer"><span className="contact-kicker">INSTAGRAM</span><h2>@xvc.leather.goods</h2><span className="contact-arrow">↗</span></a>
        <a className="contact-card" href="https://m.me/xvcleathergoods" target="_blank" rel="noreferrer"><span className="contact-kicker">FACEBOOK MESSENGER</span><h2>XVC Leather Goods</h2><span className="contact-arrow">↗</span></a>
      </section>
      <section className="address-block shell"><div><p className="eyebrow">VISIT</p><h2>Find XVC Leather Goods</h2></div><address>60 Atumn Street, Summer Homes Subdivision,<br />Brgy. Concepcion Uno, Marikina City,<br />Philippines, 1807</address><p className="hours">Hours shown: Always open</p></section>
      <section className="contact-cta"><p>For custom or bulk orders, send us your project details.</p><Link className="button button-dark" href="/custom-orders">Request a quote <span aria-hidden="true">↗</span></Link></section>
    </>
  );
}
