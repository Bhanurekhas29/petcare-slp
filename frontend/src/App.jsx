import { useEffect, useState } from "react";
import api from "./api/client";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import StatsStrip from "./components/StatsStrip";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import Gallery from "./components/Gallery";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

export default function App() {
  const [data, setData] = useState({
    siteSettings: null,
    hero: null,
    services: [],
    whyChooseUs: [],
    processSteps: [],
    plans: [],
    gallery: [],
    testimonials: [],
    faqs: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/site-settings/"),
      api.get("/hero/"),
      api.get("/services/"),
      api.get("/why-choose-us/"),
      api.get("/process-steps/"),
      api.get("/plans/"),
      api.get("/gallery/"),
      api.get("/testimonials/"),
      api.get("/faqs/"),
    ])
      .then(([settings, hero, services, whyChooseUs, processSteps, plans, gallery, testimonials, faqs]) => {
        setData({
          siteSettings: settings.data,
          hero: hero.data,
          services: services.data,
          whyChooseUs: whyChooseUs.data,
          processSteps: processSteps.data,
          plans: plans.data,
          gallery: gallery.data,
          testimonials: testimonials.data,
          faqs: faqs.data,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sky-100">
        <div className="w-10 h-10 border-4 border-sky-300 border-t-orange-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header siteSettings={data.siteSettings} />
      <Hero hero={data.hero} />
      <Services services={data.services} />
      <StatsStrip />
      <WhyChooseUs items={data.whyChooseUs} />
      <Process steps={data.processSteps} />
      <Gallery images={data.gallery} />
      <Pricing plans={data.plans} />
      <Testimonials testimonials={data.testimonials} />
      <FAQ faqs={data.faqs} />
      <Contact siteSettings={data.siteSettings} />
      <Footer siteSettings={data.siteSettings} />
      <FloatingActions siteSettings={data.siteSettings} />
    </div>
  );
}
