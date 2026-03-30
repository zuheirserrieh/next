import { getDb } from "@/lib/db";
import { submitContactAction } from "@/lib/actions";

export default async function ContactPage() {
  const db = await getDb();
  const contact = db.pages.contact;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-6 py-16">
      <section className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <p className="section-title">Contact</p>
          <h1 className="text-4xl text-slate-950">{contact.title}</h1>
          <p className="text-lg text-slate-600">{contact.body}</p>
          <div className="space-y-2 text-sm text-slate-600">
            <p>{contact.address}</p>
            <p>{contact.email}</p>
            <p>{contact.phone}</p>
          </div>
        </div>
        <div className="glass-panel space-y-4 p-6">
          <p className="section-title">Send a message</p>
          <form action={submitContactAction} className="space-y-4">
            <input
              name="name"
              required
              placeholder="Full name"
              className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email"
              className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
            <input
              name="subject"
              required
              placeholder="Subject"
              className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
            <textarea
              name="message"
              required
              placeholder="Tell us about your project"
              className="min-h-[140px] w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm"
            />
            <button className="w-full rounded-full bg-slate-900 px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
