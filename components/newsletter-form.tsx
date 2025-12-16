"use client";

import { Send } from "lucide-react";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  console.log(email);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setEmail("");
      }}
      className="flex flex-col sm:flex-row gap-4 mt-8"
    >
      <input
        type="email"
        placeholder="Enter your email"
        className="flex-1 px-6 py-3 rounded-full bg-card border border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        type="submit"
        className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition-all hover:scale-105 whitespace-nowrap"
      >
        Subscribe
        <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
