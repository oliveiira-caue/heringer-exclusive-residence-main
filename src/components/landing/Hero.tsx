import { Button } from "@/components/ui/button";
import { MessageCircle, ChevronDown } from "lucide-react";
// MUDANÇA AQUI: Importando sua nova imagem
import buildingImage from "@/assets/Frente_Cam06_Post.jpg";

export const Hero = () => {
  const whatsappLink = `https://wa.me/5591999143855?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+o+Heringer+Exclusive+Residence`;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={buildingImage}
          alt="Heringer Exclusive Residence"
          className="w-full h-full object-cover"
        />
        {/* Camada escura por cima da imagem para o texto aparecer melhor */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="max-w-3xl mx-auto">
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/30 animate-fade-in-up">
            <span className="text-secondary font-medium text-sm tracking-wide">
              Castanhal–PA
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary-foreground font-bold mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Descubra um novo jeito de morar
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Seu próximo passo começa com uma conversa.
          </p>
          <Button
            asChild
            size="lg"
            className="gap-3 text-lg px-8 py-6 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              Quero saber mais
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#beneficios" className="text-secondary/80 hover:text-secondary transition-colors">
          <ChevronDown className="h-8 w-8" />
        </a>
      </div>
    </section>
  );
};