import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppLink } from "@/data/businessData";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(
        BUSINESS_INFO.primaryWhatsApp,
        'Hello Awesome Cakes "N" More! I would like to make an inquiry.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-xl transition hover:scale-105 hover:bg-emerald-500"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}