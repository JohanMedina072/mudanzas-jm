import Header from "./components/Header";
import Hero from "./components/Hero";
import {
  TrustBar,
  About,
  Services,
  FeaturedService,
  Coverage,
  Process,
  CTA,
  Why,
} from "./components/Sections";
import {
  Gallery,
  Testimonials,
  FAQ,
  QuoteForm,
  Footer,
  FloatWA,
} from "./components/FinalSections";
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <FeaturedService />
        <Coverage />
        <Process />
        <CTA />
        <Why />
        <Gallery />
        <Testimonials />
        <FAQ />
        <QuoteForm />
      </main>
      <Footer />
      <FloatWA />
    </>
  );
}
