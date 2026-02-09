import {
  Header,
  Hero,
  Benefits,
  About,
  Gallery,
  QualityStandards,
  Location,
  Lifestyle,
  CTAFinal,
  Footer,
  WhatsAppButton,
} from "@/components/landing";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Benefits />
      <About />
      <Gallery />
      <QualityStandards />
      <Lifestyle />
      <Location />
      <CTAFinal />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
