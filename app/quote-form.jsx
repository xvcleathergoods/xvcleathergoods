"use client";

export function QuoteForm() {
  function sendQuote(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Bulk order enquiry — XVC Leather Goods");
    const body = encodeURIComponent(
      `Name: ${form.get("name")}\nOrganization: ${form.get("organization") || "Not provided"}\nEmail: ${form.get("email")}\nPhone: ${form.get("phone") || "Not provided"}\nProducts or design: ${form.get("project")}\nQuantity: ${form.get("quantity") || "Not provided"}\nAdditional details: ${form.get("details") || "Not provided"}`
    );
    window.location.href = `mailto:xvcleathergoods@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="quote-form" onSubmit={sendQuote}>
      <div className="form-row">
        <label>Your name<input name="name" autoComplete="name" required /></label>
        <label>Organization<input name="organization" autoComplete="organization" /></label>
      </div>
      <div className="form-row">
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <div className="form-row">
        <label>Product or design<textarea name="project" rows="2" required placeholder="What are you interested in?" /></label>
        <label>Estimated quantity<input name="quantity" inputMode="numeric" /></label>
      </div>
      <label>Additional details<textarea name="details" rows="3" placeholder="Colors, sizes, or other details" /></label>
      <button className="button button-light form-submit" type="submit">Prepare email enquiry <span aria-hidden="true">↗</span></button>
      <p className="form-note">This form opens your email app; it does not send information until you choose to send the email.</p>
    </form>
  );
}
