<<<<<<< HEAD
import { usePageContent } from './hooks/usePageContent';
import Header from './components/Header';
import FloatingActions from './components/FloatingActions';
import Hero from './components/Hero';
import Treatments from './components/Treatments';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import Transformation from './components/Transformation';
import Team from './components/Team';
import Products from './components/Products';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const { data, loading, error } = usePageContent();

  if (loading) return <LoadingScreen />;
  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">
        Could not load page content. Is the backend running?
=======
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
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
      </div>
    );
  }

  return (
<<<<<<< HEAD
    <div className="overflow-x-hidden">
      <Header siteSettings={data.site_settings} />
      <FloatingActions siteSettings={data.site_settings} />
      <main>
        <Hero hero={data.hero} siteSettings={data.site_settings} />
        <Treatments treatments={data.treatments} />
        <Process steps={data.process_steps} />
        <WhyUs points={data.why_us} siteSettings={data.site_settings} />
        <Transformation transformation={data.transformation} />
        <Team team={data.team} />
        <Products products={data.products} />
        <Testimonials testimonials={data.testimonials} />
        <Gallery images={data.gallery} />
        <FAQ faqs={data.faqs} />
        <CTA cta={data.cta} siteSettings={data.site_settings} />
        <Contact siteSettings={data.site_settings} />
      </main>
      <Footer siteSettings={data.site_settings} />
=======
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
>>>>>>> a33b6b9d4ed4b484eb725e23700369122ea71a08
    </div>
  );
}
