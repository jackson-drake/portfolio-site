import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData); // replace with actual submission
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="contact-section text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 neon-text neon-glow">
        Contact
      </h2>
      <p className="opacity-80 mb-8 max-w-xl mx-auto">
        Want to work together or have a question? Fill out the form below!
      </p>

      <form onSubmit={handleSubmit} className="contact-form glass mx-auto p-8 rounded-xl flex flex-col gap-4 max-w-lg">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="form-input"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="form-input"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
          className="form-input"
        />
        <button type="submit" className="btn-primary mt-2">
          Send Message
        </button>
      </form>

      {submitted && <p className="mt-4 neon-text neon-glow animate-pulse">Thanks! Your message has been sent.</p>}
    </section>
  );
}
