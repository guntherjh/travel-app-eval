import { FormEvent, useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="footer">
      <form className="newsletter-form" onSubmit={subscribe}>
        <label htmlFor="newsletter-email">Travel deals in your inbox</label>
        <input
          id="newsletter-email"
          name="newsletterEmail"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button id="newsletter-signup-button" type="submit">
          Sign up
        </button>
        {subscribed && <span className="newsletter-confirmation">You're on the list!</span>}
      </form>
      <p className="footer-copy">© 2026 Wanderfare Demo Travel Co.</p>
    </footer>
  );
}
