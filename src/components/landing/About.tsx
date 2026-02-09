import { useEffect, useRef, useState } from "react";
import { Check, Building2, MapPin, Home } from "lucide-react";
import fachadaImage from "@/assets/fachada-heringer.jpg";

const highlights = [
  {
    icon: Home,
    title: "2 e 3 Quartos",
    description: "Para cada momento da vida",
  },
  {
    icon: Building2,
    title: "Alto Padrão",
    description: "Qualidade que você percebe",
  },
  {
    icon: MapPin,
    title: "Bem Localizado",
    description: "Perto de tudo que importa",
  },
];

const features = [
  "Varandas integradas",
  "Áreas de lazer completas",
  "Infraestrutura inteligente",
  "Projeto pensado para famílias",
];

export const About = () => {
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
      id="sobre"
      className="py-16 md:py-24 bg-card"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            className={`relative ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={fachadaImage}
                alt="Heringer Exclusive Residence"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground py-3 px-5 rounded-xl shadow-lg hidden md:block">
              <p className="font-serif text-xl font-bold">Castanhal–PA</p>
              <p className="text-primary-foreground/80 text-sm">Sua nova cidade</p>
            </div>
          </div>

          {/* Content */}
          <div
            className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.2s" }}
          >
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Sobre o Empreendimento
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-3 mb-2">
              Heringer Exclusive Residence
            </h2>
            <div className="w-16 h-1 bg-secondary mb-6 rounded-full" />

            {/* Highlights Grid */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {highlights.map((item) => (
                <div key={item.title} className="text-center p-3 rounded-lg bg-background border border-border">
                  <div className="w-10 h-10 mx-auto rounded-full bg-secondary/10 flex items-center justify-center mb-2">
                    <item.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                  <p className="text-muted-foreground text-xs">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-4 mb-6">
              <p className="text-muted-foreground leading-relaxed">
                Um empreendimento para quem busca <strong className="text-foreground">conforto, praticidade 
                e segurança</strong> no dia a dia.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Quer entender se o Heringer é ideal para sua família? Vamos conversar.
              </p>
            </div>

            {/* Features List */}
            <div className="bg-background rounded-xl p-5 border border-border">
              <h4 className="font-semibold text-foreground mb-3">O que você vai encontrar</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                      <Check className="h-3 w-3 text-secondary" />
                    </div>
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
