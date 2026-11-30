"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      setLoading(true);
      setError("");
      setSuccess(false);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) throw new Error("Message could not be sent. Please email me directly.");

      setSuccess(true);
      form.reset();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input name="name" placeholder="Your name" aria-label="Your name" autoComplete="name" required />
      <input name="email" type="email" placeholder="Your email" aria-label="Your email" autoComplete="email" required />
      <textarea name="message" placeholder="What are you working on?" aria-label="Message" required />
      <button type="submit" disabled={loading}>{loading ? "Sending…" : "Send message →"}</button>
      {success && <p className="form-success" role="status">Message sent. Thanks for reaching out!</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
