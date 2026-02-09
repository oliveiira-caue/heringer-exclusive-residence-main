import { useEffect, useRef, useState } from "react";
import { Home, Waves, Shield, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: Home,
    title: "Condomínio Inteligente",
    description: "Tecnologia pensada para facilitar o dia a dia.",
  },
  {
    icon: Waves,
    title: "Lazer Completo",
    description: "Áreas comuns que fazem sentido para famílias.",
  },
  {
    icon: Shield,
    title: "Segurança 24h",
    description: "Tranquilidade desde a portaria até sua porta.",
  },
  {
    icon: Sparkles,
    title: "Projeto Funcional",
    description: "Espaços planejados para o seu conforto.",
  },
];

export const Benefits = () => {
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
      id="beneficios"
      className="py-16 md:py-24 bg-background"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            O Empreendimento
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Pensado para quem valoriza qualidade
          </h2>
          <div className="w-16 h-1 bg-secondary mx-auto mb-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`group relative p-6 rounded-xl bg-card border border-border shadow-sm hover:shadow-lg hover:border-secondary/30 transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                  <benefit.icon className="h-7 w-7 text-primary group-hover:text-secondary-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
