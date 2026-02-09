import { useEffect, useRef, useState } from "react";
import { Gem, Ruler, Lightbulb, Droplets, Wind, Lock } from "lucide-react";

const qualityItems = [
  {
    icon: Gem,
    title: "Acabamento Premium",
    description: "Materiais selecionados com cuidado.",
  },
  {
    icon: Ruler,
    title: "Projeto Inteligente",
    description: "Cada metro quadrado bem aproveitado.",
  },
  {
    icon: Lightbulb,
    title: "Infraestrutura Moderna",
    description: "Preparado para o futuro.",
  },
  {
    icon: Droplets,
    title: "Qualidade Hidráulica",
    description: "Instalações duráveis e eficientes.",
  },
  {
    icon: Wind,
    title: "Ventilação Natural",
    description: "Conforto térmico o ano todo.",
  },
  {
    icon: Lock,
    title: "Segurança Integrada",
    description: "Preparado para tecnologia.",
  },
];

export const QualityStandards = () => {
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
      className="py-16 md:py-24 bg-primary"
    >
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Qualidade
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-foreground mt-3 mb-2">
            Padrão que você percebe
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-4 rounded-full" />
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Detalhes construtivos pensados para o seu bem-estar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {qualityItems.map((item, index) => (
            <div
              key={item.title}
              className={`group flex gap-4 p-5 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 hover:border-secondary/30 hover:bg-secondary/10 transition-all duration-300 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="flex-shrink-0">
                <div className="w-11 h-11 rounded-lg bg-secondary/20 flex items-center justify-center group-hover:bg-secondary transition-colors">
                  <item.icon className="h-5 w-5 text-secondary group-hover:text-secondary-foreground transition-colors" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-primary-foreground/70 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
