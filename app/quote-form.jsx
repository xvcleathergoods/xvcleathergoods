"use client";

import { useState } from "react";

export function QuoteForm() {
  const [status, setStatus] = useState("idle");

  async function sendQuote(event) {
    event.preventDefault();
    if (status === "sending") return;

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = Object.fromEntries(
      Array.from(formData.entries(), ([key, value]) => [key, String(value)])
    );

    setStatus("sending");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Inquiry could not be sent.");

      formElement.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="quote-form" onSubmit={sendQuote} aria-busy={status === "sending"}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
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
      <button className="button button-light form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending enquiry…" : "Send enquiry"} <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">Submitting this form sends your inquiry to the XVC inbox.</p>
      {status === "success" && (
        <p className="form-note" role="status">Thank you. Your enquiry has been submitted to XVC Leather Goods.</p>
      )}
      {status === "error" && (
        <p className="form-note" role="alert">
          We couldn’t send your enquiry. Please email <a href="mailto:xvcleathergoods@gmail.com">xvcleathergoods@gmail.com</a> directly.
        </p>
      )}
    </form>
  );
}
