import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Video } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, scaleIn } from "@/hooks/useScrollAnimation";

const WHATSAPP_URL = "https://wa.me/5511940421514?text=Oi%2C%20vim%20pelo%20site%20e%20gostaria%20de%20saber%20sobre%20o%20tratamento%20para%20emagrecimento.";

const FinalCTASection = () => {
  return (
    <section className="py-24 md:py-32 bg-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-6xl font-display font-black text-white mb-6 leading-tight"
            variants={staggerItem}
          >
            Antes de tentar mais uma vez sozinha,{" "}
            <span className="text-accent">faça uma avaliação médica</span>
          </motion.h2>
          
          <motion.p 
            className="text-xl md:text-2xl text-white/80 mb-12"
            variants={staggerItem}
          >
            Dê o primeiro passo para um emagrecimento seguro e acompanhado.
          </motion.p>
          
          <motion.div variants={scaleIn}>
            <Button 
              asChild 
              size="lg" 
              className="btn-accent rounded-full text-xl px-12 py-8 font-bold animate-pulse-glow"
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Agendar consulta
                <ArrowRight className="w-6 h-6 ml-3" />
              </a>
            </Button>
          </motion.div>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-8 text-white/70 text-lg mt-10"
            variants={staggerItem}
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-accent" />
              <span>Atendimento presencial</span>
            </div>
            <div className="flex items-center gap-3">
              <Video className="w-5 h-5 text-accent" />
              <span>Atendimento online</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTASection;
