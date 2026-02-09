import { useEffect, useRef, useState } from "react";
import { Heart, Wifi, Sun, Users } from "lucide-react";
// MUDANÇA AQUI: Importando a nova imagem da varanda
import lifestyleImage from "@/assets/Cam_6_Sacada_.jpg";

const lifestylePoints = [
  {
    icon: Heart,
    title: "Família",
    description: "Espaços para momentos especiais.",
  },
  {
    icon: Wifi,
    title: "Tecnologia",
    description: "Praticidade no dia a dia.",
  },
  {
    icon: Sun,
    title: "Bem-estar",
    description: "Ambientes que fazem bem.",
  },
  {
    icon: Users,
    title: "Convivência",
    description: "Vizinhança que faz sentido.",
  },
];

export const Lifestyle = () => {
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
      className="py-16 md:py-24 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content */}
          <div
            className={`order-2 lg:order-1 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Estilo de Vida
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-3 mb-2">
              Um novo jeito de morar
            </h2>
            <div className="w-16 h-1 bg-secondary mb-5 rounded-full" />
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Cada detalhe pensado para o seu conforto.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {lifestylePoints.map((point, index) => (
                <div
                  key={point.title}
                  className="p-4 rounded-xl bg-card border border-border hover:border-secondary/30 transition-all"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mb-3">
                    <point.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            className={`order-1 lg:order-2 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={lifestyleImage}
                  alt="Lifestyle no Heringer Exclusive Residence"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-4 -left-4 bg-primary p-4 rounded-xl shadow-xl max-w-[200px] hidden md:block animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                <p className="font-serif text-lg font-semibold text-primary-foreground mb-1">
                  Seu novo lar
                </p>
                <p className="text-primary-foreground/80 text-xs">
                  A partir de R$ 470.000
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};