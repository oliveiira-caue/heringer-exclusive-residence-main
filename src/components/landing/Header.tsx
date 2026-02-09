import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, Menu, X } from "lucide-react";
import logo from "@/assets/logo-heringer.jpg";

const WHATSAPP_NUMBER = "559199143855";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá, gostaria de saber mais sobre o Heringer Exclusive Residence.");

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappLink = `https://wa.me/5591999143855?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+o+Heringer+Exclusive+Residence`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary/98 backdrop-blur-md shadow-lg py-2"
          : "bg-primary py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <img
            src={logo}
            alt="Heringer Exclusive Residence"
            className="h-12 md:h-14 w-auto object-contain rounded"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#beneficios"
            className="text-primary-foreground/80 hover:text-secondary transition-colors font-medium"
          >
            Benefícios
          </a>
          <a
            href="#sobre"
            className="text-primary-foreground/80 hover:text-secondary transition-colors font-medium"
          >
            Sobre
          </a>
          <a
            href="#galeria"
            className="text-primary-foreground/80 hover:text-secondary transition-colors font-medium"
          >
            Galeria
          </a>
          <a
            href="#localizacao"
            className="text-primary-foreground/80 hover:text-secondary transition-colors font-medium"
          >
            Localização
          </a>
          <Button 
            asChild 
            variant="outline"
            className="gap-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Fale Conosco
            </a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-primary-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-primary shadow-lg md:hidden animate-fade-in">
            <nav className="flex flex-col p-4 gap-4">
              <a
                href="#beneficios"
                className="text-primary-foreground/80 hover:text-secondary transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Benefícios
              </a>
              <a
                href="#sobre"
                className="text-primary-foreground/80 hover:text-secondary transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sobre
              </a>
              <a
                href="#galeria"
                className="text-primary-foreground/80 hover:text-secondary transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Galeria
              </a>
              <a
                href="#localizacao"
                className="text-primary-foreground/80 hover:text-secondary transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Localização
              </a>
              <Button 
                asChild 
                variant="outline"
                className="gap-2 w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Fale Conosco
                </a>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
