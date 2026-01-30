import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WHATSAPP_URL = "https://wa.me/5511940421514?text=Oi%2C%20vim%20pelo%20site%20e%20gostaria%20de%20saber%20sobre%20o%20tratamento%20para%20emagrecimento.";

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 btn-whatsapp px-6 py-4 rounded-full shadow-2xl"
      aria-label="Tirar dúvida no WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-bold hidden sm:inline">Tirar dúvida</span>
    </motion.a>
  );
};

export default FloatingWhatsApp;
