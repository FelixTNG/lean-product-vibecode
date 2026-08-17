import { useState, type FormEvent } from "react";
import { sendWebhook } from "@/services/webhook";
import type { ContactPayload } from "@/types";

const fieldClass =
  "min-h-12 w-full rounded-xl border border-outline-variant bg-surface-bright px-4 text-base text-on-surface outline-none transition placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-primary/20";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      setStatus("");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email.");
      setStatus("");
      return;
    }
    if (!message.trim()) {
      setError("Please enter a message.");
      setStatus("");
      return;
    }

    setError("");
    setSending(true);
    const payload: ContactPayload = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    const outcome = await sendWebhook(payload);
    setSending(false);

    if (outcome.skipped) {
      setStatus(
        "No Google Sheet URL yet. Add VITE_WEBHOOK_URL in .env (see examples/form-to-webhook).",
      );
      return;
    }
    if (!outcome.ok) {
      setStatus(outcome.error ?? "Could not send. Try again.");
      return;
    }
    setStatus("Sent. Check your Google Sheet for a new row.");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <section
      id="contact"
      data-feature="contact-section"
      data-screen="Home"
      data-log="LOG-004"
      className="bg-surface-dim/60"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-primary">Contact</p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
              Tell us what you need
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-on-surface-variant">
              Messages can go to a Google Sheet when you set the webhook URL. This page stays a
              public site — no admin panel here.
            </p>
          </div>

          <div className="lg:col-span-7">
            <form
              id="contact-form"
              data-feature="contact-form"
              aria-label="Contact form"
              className="rounded-3xl bg-surface-bright p-6 shadow-elevation-1 sm:p-8"
              onSubmit={(event) => {
                void onSubmit(event);
              }}
            >
              <div className="space-y-5">
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-on-surface"
                    htmlFor="contact-name"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    data-feature="contact-name"
                    className={fieldClass}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-on-surface"
                    htmlFor="contact-email"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    data-feature="contact-email"
                    type="email"
                    className={fieldClass}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-sm font-medium text-on-surface"
                    htmlFor="contact-message"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    data-feature="contact-message"
                    rows={4}
                    className={`${fieldClass} py-3`}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                </div>
                {error ? (
                  <p className="text-sm font-medium text-error" data-feature="contact-form-error" role="alert">
                    {error}
                  </p>
                ) : null}
                <button
                  id="contact-submit"
                  data-feature="contact-submit"
                  type="submit"
                  disabled={sending}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-on-primary shadow-elevation-1 transition hover:bg-primary-hover hover:shadow-elevation-2 disabled:opacity-60 sm:w-auto"
                >
                  {sending ? "Sending…" : "Send message"}
                </button>
                {status ? (
                  <p
                    className="rounded-xl bg-primary-container/60 px-4 py-3 text-sm text-on-primary-container"
                    data-feature="contact-form-status"
                  >
                    {status}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
