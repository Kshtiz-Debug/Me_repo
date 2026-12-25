import { useServerFn } from "@tanstack/react-start";
import { Github, Linkedin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Reveal, Section } from "./Section";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/portfolio";
import { submitContactMessage } from "@/lib/contact.functions";

export function Contact() {
  const submit = useServerFn(submitContactMessage);
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const hasLinkedIn = profile.linkedin !== "https://www.linkedin.com/in/";

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;

    if (form.name.trim().length < 2) {
      toast.error("Please enter your name.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      toast.error("Please enter a valid email.");
      return;
    }
    if (form.message.trim().length < 10) {
      toast.error("Your message should be at least 10 characters.");
      return;
    }

    setPending(true);
    try {
      await submit({ data: form });
      toast.success("Message sent — I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <Section id="contact" eyebrow="The next good thing" title="Have a problem worth solving?">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="contact-invitation">
            Open to internships, freelance AI/full-stack work, and collaborations on products that
            actually ship. Drop a message and I'll reply.
          </p>

          <div className="contact-links">
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="contact-link">
              <Phone className="size-4 text-primary" />
              {profile.phone}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="contact-link">
              <Github className="size-4 text-primary" />
              {profile.githubHandle}
            </a>
            {hasLinkedIn ? (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-link">
                <Linkedin className="size-4 text-primary" /> LinkedIn
              </a>
            ) : null}
          </div>
          <p className="contact-note">Prefer a direct hello? Leave me a note using the form.</p>
        </Reveal>

        <Reveal delay={100}>
          <form onSubmit={onSubmit} className="contact-form">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="form-input mt-2"
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="form-input mt-2"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What would you like to build?"
                rows={6}
                className="form-input mt-2 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={pending}
              className="button-primary mt-6 disabled:cursor-wait disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send message"}
              <Send className="size-4" />
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
