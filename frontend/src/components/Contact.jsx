import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';
import { submitContactMessage } from '../api/client';

const initialForm = { name: '', email: '', phone: '', message: '' };

export default function Contact({ siteSettings }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await submitContactMessage(form);
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
    }
  };

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    siteSettings?.address || 'London'
  )}&output=embed`;

  return (
    <section id="book" className="py-6 md:py-8 bg-background">
      <div className="container-px mx-auto max-w-xl text-center">
        <Reveal>
          <p className="eyebrow">Book Online</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-display italic text-foreground">Request an appointment</h2>
          <p className="mt-3 text-muted-foreground">Tell us about your pup and we'll confirm a slot shortly.</p>
        </Reveal>
      </div>

      <div className="container-px mx-auto max-w-5xl mt-10 grid md:grid-cols-2 gap-8 items-start">
        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="bg-card p-8 rounded-2xl shadow-soft border border-border space-y-4 text-left">
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-full border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all"
            />
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
              className="w-full px-4 py-3 rounded-full border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all"
            />
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone (optional)"
              className="w-full px-4 py-3 rounded-full border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all"
            />
            <textarea
              required
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your pet..."
              rows={4}
              className="w-full px-4 py-3 rounded-2xl border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none transition-all resize-none"
            />

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-3.5 rounded-full bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:bg-primary-deep hover:scale-[1.02] transition-all duration-200 disabled:opacity-60"
            >
              {status === 'success' ? (
                <>
                  <CheckCircle2 className="w-5 h-5" /> Sent!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> {status === 'submitting' ? 'Sending...' : 'Request appointment'}
                </>
              )}
            </button>
            {status === 'error' && (
              <p className="text-sm font-semibold text-black text-center">Something went wrong. Please try again.</p>
            )}
          </form>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="h-full min-h-[420px] rounded-2xl overflow-hidden shadow-soft border border-border">
            <iframe
              title="Studio location map"
              src={mapSrc}
              className="w-full h-full min-h-[420px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
