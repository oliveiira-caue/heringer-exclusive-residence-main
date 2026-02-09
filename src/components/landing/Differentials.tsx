import { useEffect, useRef, useState } from "react";
import {
  Smartphone,
  Building2,
  TreePine,
  ShieldCheck,
  LayoutGrid,
  Thermometer,
} from "lucide-react";

const differentials = [
  {
    icon: Smartphone,
    title: "Condomínio Inteligente",
    description: "Tecnologia no seu dia a dia",
  },
  {
    icon: Building2,
    title: "Alto Padrão",
    description: "Qualidade em cada detalhe",
  },
  {
    icon: TreePine,
    title: "Lazer Completo",
    description: "Para toda a família",
  },
  {
    icon: ShieldCheck,
    title: "Segurança 24h",
    description: "Tranquilidade garantida",
  },
  {
    icon: LayoutGrid,
    title: "Plantas Funcionais",
    description: "Espaços bem aproveitados",
  },
  {
    icon: Thermometer,
    title: "Conforto Térmico",
    description: "Ambientes agradáveis",
  },
];

export const Differentials = () => {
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
      id="diferenciais"
      className="py-14 md:py-20 bg-primary"
    >
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-10 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">
            Diferenciais
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground mt-2 mb-3">
            Tudo em um só lugar
          </h2>
          <div className="w-12 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {differentials.map((item, index) => (
            <div
              key={item.title}
              className={`group text-center p-4 rounded-lg bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-secondary/10 hover:border-secondary/30 transition-all duration-300 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="w-10 h-10 mx-auto rounded-lg bg-secondary/20 flex items-center justify-center mb-3 group-hover:bg-secondary group-hover:scale-105 transition-all">
                <item.icon className="h-5 w-5 text-secondary group-hover:text-secondary-foreground transition-colors" />
              </div>
              <h3 className="font-semibold text-primary-foreground text-sm mb-1">
                {item.title}
              </h3>
              <p className="text-primary-foreground/70 text-xs leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
