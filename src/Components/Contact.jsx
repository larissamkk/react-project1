import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="contact" id="contact">
      <div className="section-head">
        <p className="eyebrow">Contact</p>
        <h2>Let's design your space</h2>
        <p className="section-text">Tell us about your project and we'll get back to you.</p>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Tell us about your project..."
          value={form.message}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn">Send Message</button>
        {sent && <p className="success">Thank you! We'll be in touch soon. 🌿</p>}
      </form>
    </section>
  );
}

export default Contact;