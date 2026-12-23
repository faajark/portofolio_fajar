"use client";

import { useState } from "react";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  const res = await fetch("https://formspree.io/f/xoeqpdwe", { 
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ name, email, message }),
  });
  if (res.ok) {
    setLoading(false);
    setName(""); setEmail(""); setMessage("");
    alert("Message sent successfully!");
  } else {
    setLoading(false);
    alert("Oops! There was an error.");
  }
};

  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center items-center px-8 lg:px-16 lg:ml-24 py-24 text-center">
      <div className="max-w-xl w-full">
        <p className="text-primary font-mono text-sm mb-4">03. What&apos;s Next?</p>
        <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
          Get In Touch
        </h2>
        <p className="text-secondary mb-12 leading-relaxed">
          Have a project in mind or just want to say hi? My inbox is always open.
          I&apos;ll get back to you as soon as I can!
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-3 rounded bg-card border border-border focus:outline-none focus:border-primary text-foreground placeholder-secondary/60"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-3 rounded bg-card border border-border focus:outline-none focus:border-primary text-foreground placeholder-secondary/60"
            />
          </div>
          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={loading}
            rows={5}
            className="w-full px-4 py-3 rounded bg-card border border-border focus:outline-none focus:border-primary text-foreground placeholder-secondary/60 resize-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-primary text-background rounded font-mono text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {loading ? "Sending..." : "Say Hello"}
          </button>
        </form>
      </div>
    </section>
  );
}