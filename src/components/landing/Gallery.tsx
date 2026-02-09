import { useEffect, useRef, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { MessageCircle, Image, LayoutGrid, Download } from "lucide-react";
import planta2Quartos from "@/assets/planta-2-quartos.jpg";
import planta3Quartos from "@/assets/planta-3-quartos.jpg";
import fachadaNoturna from "@/assets/gallery/fachada-noturna.jpg";
import churrasqueira from "@/assets/gallery/churrasqueira.jpg";
import quadraFutebol from "@/assets/gallery/quadra-futebol.jpg";
import piscina from "@/assets/gallery/piscina.jpg";
import academia from "@/assets/gallery/academia.jpg";
import salaoFestas from "@/assets/gallery/salao-festas.jpg";
import salaJogos from "@/assets/gallery/sala-jogos.jpg";

const photos = [
  { src: fachadaNoturna, alt: "Fachada noturna do Heringer Exclusive Residence" },
  { src: churrasqueira, alt: "Área de churrasqueira" },
  { src: quadraFutebol, alt: "Quadra de futebol" },
  { src: piscina, alt: "Piscina" },
  { src: academia, alt: "Academia" },
  { src: salaoFestas, alt: "Salão de festas" },
  { src: salaJogos, alt: "Sala de jogos" },
];

const floorPlans = [
  {
    src: planta2Quartos,
    alt: "Planta do apartamento de 2 quartos",
    title: "2 Quartos",
    area: "~55m²",
    features: ["Suíte", "Varanda", "Cozinha integrada"],
  },
  {
    src: planta3Quartos,
    alt: "Planta do apartamento de 3 quartos",
    title: "3 Quartos",
    area: "~65m²",
    features: ["1 Suíte", "Varanda", "Área técnica"],
  },
];

export const Gallery = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    });
  }, [api]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const whatsappLink = `https://wa.me/5591999143855?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+o+Heringer+Exclusive+Residence`;

  return (
    <section
      ref={sectionRef}
      id="galeria"
      className="py-16 md:py-24 bg-background"
    >
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-10 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Galeria
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-3 mb-2">
            Veja de perto
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        <div
          className={`max-w-5xl mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          style={{ animationDelay: "0.2s" }}
        >
          <Tabs defaultValue="fotos" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 bg-card border border-border">
              <TabsTrigger value="fotos" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Image className="h-4 w-4" />
                Fotos
              </TabsTrigger>
              <TabsTrigger value="plantas" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <LayoutGrid className="h-4 w-4" />
                Plantas
              </TabsTrigger>
            </TabsList>

            <TabsContent value="fotos">
              <Carousel
                setApi={setApi}
                opts={{
                  align: "start",
                  loop: false,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {photos.map((image, index) => (
                    <CarouselItem key={index}>
                      <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
                        <img
                          src={image.src}
                          alt={image.alt}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                
                {canScrollPrev && (
                  <CarouselPrevious className="left-4 bg-card/90 hover:bg-card border-secondary/30 shadow-lg" />
                )}
                
                {canScrollNext && (
                  <CarouselNext className="right-4 bg-card/90 hover:bg-card border-secondary/30 shadow-lg" />
                )}
              </Carousel>

              <div className="flex justify-center gap-2 mt-6">
                {photos.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => api?.scrollTo(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      current === index 
                        ? "bg-secondary w-4" 
                        : "bg-secondary/30 hover:bg-secondary/60"
                    }`}
                    aria-label={`Ir para foto ${index + 1}`}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="plantas">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  {floorPlans.map((plan, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedPlan(index)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
                        selectedPlan === index
                          ? "border-secondary bg-secondary/5 shadow-md"
                          : "border-border hover:border-secondary/30 bg-card"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-foreground text-lg">
                          {plan.title}
                        </h3>
                        <span className="text-secondary font-medium bg-secondary/10 px-3 py-1 rounded-full text-sm">
                          {plan.area}
                        </span>
                      </div>
                      <ul className="flex flex-wrap gap-2">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className="text-muted-foreground text-sm bg-muted px-2 py-1 rounded"
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </button>
                  ))}

                  <Button
                    asChild
                    className="w-full gap-2 mt-4 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    size="lg"
                  >
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-5 w-5" />
                      Receber plantas e valores
                    </a>
                  </Button>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-xl bg-card border border-border">
                    <img
                      src={floorPlans[selectedPlan].src}
                      alt={floorPlans[selectedPlan].alt}
                      className="w-full h-full object-contain p-4"
                    />
                  </div>
                  
                  <div className="w-full bg-primary rounded-xl p-4 shadow-lg flex flex-col gap-3">
                    <p className="font-semibold text-primary-foreground text-center text-lg">
                      {floorPlans[selectedPlan].title} • {floorPlans[selectedPlan].area}
                    </p>
                    <a
                      href={floorPlans[selectedPlan].src}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-secondary hover:bg-secondary/90 text-secondary-foreground py-2 px-4 rounded-lg font-medium transition-colors text-sm cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      Baixar planta
                    </a>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};