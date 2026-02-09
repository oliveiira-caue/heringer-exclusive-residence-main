import logo from "@/assets/logo-heringer.jpg";
import { MessageCircle, Instagram, Facebook } from "lucide-react";

const WHATSAPP_NUMBER = "559199143855";

export const Footer = () => {
  return (
    <footer className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo & About */}
          <div>
            <img
              src={logo}
              alt="Heringer Exclusive Residence"
              className="h-16 w-auto object-contain mb-6 rounded"
            />
            <p className="text-primary-foreground/70 leading-relaxed">
              Heringer Exclusive Residence é o lugar perfeito para sua família 
              viver com conforto, segurança e qualidade de vida em Castanhal–PA.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#beneficios"
                  className="text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  Benefícios
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  className="text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  Sobre
                </a>
              </li>
              <li>
                <a
                  href="#galeria"
                  className="text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  Galeria
                </a>
              </li>
              <li>
                <a
                  href="#localizacao"
                  className="text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  Localização
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-primary-foreground mb-6">Contato</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`https://wa.me/5591999143855?text=Hello%2C+I+would+like+to+know+more+about+Heringer+Exclusive+Residence`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-center gap-3 text-primary-foreground/70 hover:text-secondary transition-colors"
                >
                  <Facebook className="h-5 w-5" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <p className="text-center text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} Heringer Exclusive Residence. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};
