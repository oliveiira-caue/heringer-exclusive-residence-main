import { useEffect, useRef, useState } from "react";
import { MapPin, Car, GraduationCap, ShoppingBag } from "lucide-react";

const highlights = [
  {
    icon: Car,
    label: "Fácil acesso às principais vias",
  },
  {
    icon: GraduationCap,
    label: "Perto de escolas e serviços",
  },
  {
    icon: ShoppingBag,
    label: "Comércios na região",
  },
];

export const Location = () => {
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

  return (
    <section
      ref={sectionRef}
      id="localizacao"
      className="py-16 md:py-24 bg-card"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div
            className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Localização
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-3 mb-2">
              Bem localizado em Castanhal
            </h2>
            <div className="w-16 h-1 bg-secondary mb-6 rounded-full" />
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Região tranquila com fácil acesso a tudo que você precisa.
            </p>

            <div className="flex items-center gap-3 mb-8 p-4 bg-background rounded-xl border border-border">
              <MapPin className="h-6 w-6 text-secondary flex-shrink-0" />
              <div>
                <p className="font-semibold text-foreground">Endereço</p>
                <p className="text-muted-foreground">Castanhal, Pará</p>
              </div>
            </div>

            <div className="space-y-4">
              {highlights.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <span className="text-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div
            className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.2s" }}
          >
            <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63855.94959562736!2d-47.97!3d-1.29!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92a5a3c47e6f7c8f%3A0x1b64eca7f7f5b4a0!2sCastanhal%2C%20PA!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização do Heringer Exclusive Residence"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
