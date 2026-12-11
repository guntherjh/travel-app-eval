import { FormEvent, useState } from "react";
import { track, TRACK_EVENTS } from "../lib/analytics";

const FAQS = [
  {
    q: "Can I change my flight after booking?",
    a: "Most fares allow one free date change up to 24h before departure.",
  },
  {
    q: "When is my card charged?",
    a: "At booking confirmation. Hotels marked 'pay at stay' are charged on arrival.",
  },
  {
    q: "How do Wanderfare Miles work?",
    a: "You earn 1 mile per $1. Silver tier unlocks free seat selection.",
  },
];

export function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [ticketId, setTicketId] = useState<string | null>(null);

  const submitTicket = (event: FormEvent) => {
    event.preventDefault();
    track(TRACK_EVENTS.supportTicketOpened, { subject });
    setTicketId("SUP-4471");
  };

  return (
    <div className="page support-page">
      <h1>Support</h1>

      <section className="faq-section">
        <h2>Frequent questions</h2>
        <ul className="faq-list">
          {FAQS.map((faq, i) => (
            <li key={faq.q} className="faq-item">
              <button className="faq-toggle" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {faq.q}
              </button>
              {openFaq === i && <p className="faq-answer">{faq.a}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="ticket-section">
        <h2>Open a ticket</h2>
        {ticketId ? (
          <p className="ticket-confirmation">
            Ticket <strong>{ticketId}</strong> opened — we reply within 24h.
          </p>
        ) : (
          <form className="ticket-form" onSubmit={submitTicket}>
            <input
              id="support-subject"
              name="subject"
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
            <textarea
              id="support-message"
              name="message"
              placeholder="How can we help?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <button id="support-ticket-submit" type="submit">
              Open ticket
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
