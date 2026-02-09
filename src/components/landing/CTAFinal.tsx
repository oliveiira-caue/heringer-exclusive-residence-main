import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "559199143855";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá, gostaria de entender melhor se o Heringer Exclusive Residence é ideal para minha família.");

export const CTAFinal = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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
      className="py-20 md:py-28 bg-primary relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`max-w-3xl mx-auto text-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <div className="w-16 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Vamos conversar?
          </h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-10">
            Tire suas dúvidas e descubra se o Heringer é ideal para você.
          </p>
          <Button
            asChild
            size="lg"
            className="gap-3 text-lg px-10 py-7 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-6 w-6" />
              Falar no WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
