<<<<<<< HEAD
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
=======
import { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import api from "../api/client";

const initialForm = { name: "", phone: "", email: "", service_needed: "", message: "" };

export default function Contact({ siteSettings }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    try {
      await api.post("/contact/", form);
      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again or call us directly.");
    }
  };

  const inputClass =
    "w-full border-[1.5px] border-black/10 bg-white rounded-[10px] px-3.5 py-3 text-sm text-ink placeholder:text-muted mt-3.5 focus:outline-none focus:border-sky-400 transition-colors";

  return (
    <section id="contact" className="relative overflow-hidden py-12 sm:py-14" style={{
      background: "linear-gradient(155deg, #e0f0f0 0%, #2e8f8f 60%, #007979 100%)",
    }}>
      <div
        className="absolute pointer-events-none"
        style={{
          top: "-20%", right: "-8%", width: "420px", height: "420px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,121,121,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
        <Reveal>
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-sky-500">Get In Touch</span>
          <h2 className="mt-2.5 font-display font-bold text-ink text-[1.7rem] sm:text-[2.2rem]" style={{ textWrap: "balance" }}>
            Get Your Free Quote Today
          </h2>
          <p className="mt-3.5 text-muted max-w-[420px]">
            Tell us what&apos;s going on and a real technician calls you back — usually within the hour.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            {siteSettings?.phone && (
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 shadow-[0_4px_12px_-4px_rgba(20,41,59,0.15)] flex items-center justify-center text-sky-500 shrink-0">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="text-xs text-muted">Call us</p>
                  <p className="font-semibold text-ink text-sm mt-0.5">{siteSettings.phone}</p>
                </div>
              </div>
            )}
            {siteSettings?.email && (
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 shadow-[0_4px_12px_-4px_rgba(20,41,59,0.15)] flex items-center justify-center text-sky-500 shrink-0">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-xs text-muted">Email us</p>
                  <p className="font-semibold text-ink text-sm mt-0.5">{siteSettings.email}</p>
                </div>
              </div>
            )}
            {siteSettings?.address && (
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 shadow-[0_4px_12px_-4px_rgba(20,41,59,0.15)] flex items-center justify-center text-sky-500 shrink-0">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-xs text-muted">Visit us</p>
                  <p className="font-semibold text-ink text-sm mt-0.5">{siteSettings.address}</p>
                </div>
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={100}>
          {status === "success" ? (
            <div className="bg-white rounded-[22px] p-10 text-center shadow-[0_30px_60px_-20px_rgba(6,17,28,0.3)]">
              <CheckCircle2 className="mx-auto text-sky-500" size={40} />
              <p className="mt-3 font-semibold text-ink">Thank you! We&apos;ll get back to you shortly.</p>
              <button className="mt-4 text-sm text-sky-500 font-bold" onClick={() => setStatus("idle")}>
                Submit another request
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-[22px] p-8 shadow-[0_30px_60px_-20px_rgba(6,17,28,0.3)]"
            >
              <div className="grid sm:grid-cols-2 gap-x-3.5">
                <input required name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className={inputClass} />
                <input required name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className={inputClass} />
              </div>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email (optional)" className={inputClass} />
              <input name="service_needed" value={form.service_needed} onChange={handleChange} placeholder="Service Needed" className={inputClass} />
              <textarea name="message" value={form.message} onChange={handleChange} placeholder="Message (optional)" rows={3} className={`${inputClass} resize-y`} />
              {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="shine relative overflow-hidden w-full mt-5 bg-sky-500 hover:bg-[#005f5f] disabled:opacity-60 text-white font-bold text-[0.85rem] tracking-[0.04em] uppercase rounded-[10px] py-4 transition-all duration-300 hover:-translate-y-0.5"
              >
                {status === "submitting" ? "Sending..." : "Get My Free Quote"}
              </button>
            </form>
          )}
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
        </Reveal>
      </div>
    </section>
  );
}
