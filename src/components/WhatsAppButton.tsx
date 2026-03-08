import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://chat.whatsapp.com/Ll4okZM3hl1ET7lqxtuXyw?mode=gi_t"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full p-4 shadow-lg hover:scale-110 transition-transform"
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={28} />
  </a>
);

export default WhatsAppButton;
