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
    "w-full border-[1.5px] border-sky-200 bg-sky-100 rounded-[10px] px-3.5 py-3 text-sm text-ink placeholder:text-muted mt-3.5 focus:outline-none focus:border-orange-400 focus:bg-white transition-colors";

  return (
    <section id="contact" className="relative overflow-hidden py-12 sm:py-14" style={{
      background: "linear-gradient(155deg, #eaf6fb 0%, #7ecbe3 60%, #4fb3d9 100%)",
    }}>
      <div
        className="absolute pointer-events-none"
        style={{
          top: "-20%", right: "-8%", width: "420px", height: "420px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(242,121,42,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
        <Reveal>
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-orange-600">Get In Touch</span>
          <h2 className="mt-2.5 font-display font-bold text-ink text-[1.7rem] sm:text-[2.2rem]" style={{ textWrap: "balance" }}>
            Get Your Free Quote Today
          </h2>
          <p className="mt-3.5 text-muted max-w-[420px]">
            Tell us what&apos;s going on and a real technician calls you back — usually within the hour.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            {siteSettings?.phone && (
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 shadow-[0_4px_12px_-4px_rgba(20,41,59,0.15)] flex items-center justify-center text-orange-500 shrink-0">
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
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 shadow-[0_4px_12px_-4px_rgba(20,41,59,0.15)] flex items-center justify-center text-orange-500 shrink-0">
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
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 shadow-[0_4px_12px_-4px_rgba(20,41,59,0.15)] flex items-center justify-center text-orange-500 shrink-0">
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
              <CheckCircle2 className="mx-auto text-orange-500" size={40} />
              <p className="mt-3 font-semibold text-ink">Thank you! We&apos;ll get back to you shortly.</p>
              <button className="mt-4 text-sm text-orange-600 font-bold" onClick={() => setStatus("idle")}>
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
                className="shine relative overflow-hidden w-full mt-5 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-bold text-[0.85rem] tracking-[0.04em] uppercase rounded-[10px] py-4 transition-all duration-300 hover:-translate-y-0.5"
              >
                {status === "submitting" ? "Sending..." : "Get My Free Quote"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
