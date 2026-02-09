import { MessageCircle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const WHATSAPP_NUMBER = "559199143855";
const WHATSAPP_MESSAGE = encodeURIComponent("Olá, gostaria de entender melhor se o Heringer Exclusive Residence é ideal para minha família.");

export const WhatsAppButton = () => {
  const isMobile = useIsMobile();
  const whatsappLink = `https://wa.me/5591999143855?text=Ol%C3%A1%2C+gostaria+de+saber+mais+sobre+o+Heringer+Exclusive+Residence`;

  // Só mostra o botão fixo no mobile
  // if (!isMobile) return null;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-fade-in"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="font-medium">WhatsApp</span>
    </a>
  );
};
