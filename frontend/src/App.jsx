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
      </div>
    );
  }

  return (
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
    </div>
  );
}
