"use client";
import { useRef, useState, type FormEvent } from "react";
import { kitchen } from "@/lib/kitchen";

export default function Inquiry({ sauce }: { sauce: boolean }) {
  const [draft, setDraft] = useState("");
  const [feedback, setFeedback] = useState("");
  const text = useRef<HTMLTextAreaElement>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) || "").trim();
    const location = value("location") ? " in " + value("location") : "";
    const message = [
      "Hello Mélanie,",
      "I’m " +
        value("name") +
        " from " +
        value("business") +
        location +
        ". I’d like wholesale information about " +
        value("interest") +
        ".",
      value("notes"),
      "You can reach me at " + value("email") + ".",
      "Thank you,\n" + value("name"),
    ]
      .filter(Boolean)
      .join("\n\n");
    setDraft(message);
    setFeedback("");
    requestAnimationFrame(() => text.current?.focus());
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setFeedback("Message copied. Paste it into your email to Mélanie.");
    } catch {
      text.current?.focus();
      text.current?.select();
      setFeedback(
        "Your message is selected. Copy it and paste it into your email.",
      );
    }
  }

  return (
    <div className="inquiry">
      <form
        onSubmit={prepare}
        onChange={() => {
          setDraft("");
          setFeedback("");
        }}
      >
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            maxLength={80}
            required
            pattern=".*\S.*"
          />
        </label>
        <label>
          Business name
          <input
            name="business"
            autoComplete="organization"
            maxLength={100}
            required
            pattern=".*\S.*"
          />
        </label>
        <label>
          Work email
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            maxLength={150}
          />
        </label>
        <label>
          City or neighborhood <small>(optional)</small>
          <input
            name="location"
            autoComplete="address-level2"
            maxLength={100}
          />
        </label>
        <label>
          Interested in
          <select
            name="interest"
            defaultValue={sauce ? "the yassa sauce" : "the full line"}
          >
            <option value="the full line">The full line</option>
            <option value="refrigerated meals">Refrigerated meals</option>
            <option value="the yassa sauce">Yassa sauce</option>
          </select>
        </label>
        <label>
          Questions for Mélanie <small>(optional)</small>
          <textarea name="notes" rows={3} maxLength={500} />
        </label>
        <p className="text-sm text-cream/80">
          Review your message here, then send it from your email app.
        </p>
        <button className="cta" type="submit">
          Prepare email <span aria-hidden>→</span>
        </button>
      </form>
      {draft && (
        <section className="draft">
          <h2 className="text-3xl mb-3">Your email</h2>
          <textarea
            ref={text}
            aria-label="Email preview"
            rows={8}
            readOnly
            value={draft}
          />
          <div className="flex flex-wrap items-center gap-5 mt-5">
            <a
              className="cta"
              href={
                "mailto:" +
                kitchen.email +
                "?subject=Le%20Succulent%20wholesale%20inquiry&body=" +
                encodeURIComponent(draft)
              }
            >
              Open email app <span aria-hidden>↗</span>
            </a>
            <button type="button" className="textlink" onClick={copy}>
              Copy message
            </button>
          </div>
          <p role="status" className="mt-3 text-sm">
            {feedback}
          </p>
        </section>
      )}
    </div>
  );
}
