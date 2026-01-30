import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Video } from "lucide-react";
import { motion } from "framer-motion";
import draVaineHero from "@/assets/dra-vaine-hero-desk.jpeg";

const WHATSAPP_URL = "https://wa.me/5511940421514?text=Oi%2C%20vim%20pelo%20site%20e%20gostaria%20de%20saber%20sobre%20o%20tratamento%20para%20emagrecimento.";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/80 z-10" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl z-0" />
      
      <div className="container relative z-20 py-24 md:py-28">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.h1 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-extrabold text-white leading-[1.2] mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              <span className="text-gradient-gold">Emagrecer</span> não é só perder peso.
              <br />
              <span className="text-white/90 block mt-3">
                É parar de sofrer com o efeito sanfona e{" "}
                <span className="text-accent">recuperar o controle do corpo.</span>
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-white/80 text-base md:text-lg lg:text-xl mb-8 max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Tratamento médico individualizado para quem busca emagrecimento com segurança, acompanhamento e resultado sustentável.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 mb-6 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Button 
                asChild 
                size="lg" 
                className="btn-accent rounded-full text-base md:text-lg px-6 md:px-8 py-6 md:py-7 font-bold animate-pulse-glow"
              >
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Agendar avaliação médica
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-6 text-white/70 text-sm justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-accent" />
                <span>Presencial</span>
              </div>
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-accent" />
                <span>Online</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Doctor Photo - Vertical format with elegant effects */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center order-1 lg:order-2"
          >
            <div className="relative">
              {/* Soft glow effect behind image */}
              <div className="absolute -inset-6 bg-accent/25 rounded-3xl blur-3xl" />
              
              {/* Photo container with fog effect */}
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src={draVaineHero} 
                  alt="Dra. Vaine - Médica especialista em emagrecimento" 
                  className="relative w-64 sm:w-72 md:w-80 lg:w-96 xl:w-[420px] aspect-[3/4] object-cover object-top"
                />
                
                {/* Subtle fog/vignette effect on edges */}
                <div className="absolute inset-0 pointer-events-none">
                  {/* Top fog */}
                  <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-primary/40 to-transparent" />
                  {/* Bottom fog */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-primary/50 to-transparent" />
                  {/* Left fog */}
                  <div className="absolute top-0 bottom-0 left-0 w-12 bg-gradient-to-r from-primary/30 to-transparent" />
                  {/* Right fog */}
                  <div className="absolute top-0 bottom-0 right-0 w-12 bg-gradient-to-l from-primary/30 to-transparent" />
                  {/* Corner vignettes for extra elegance */}
                  <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.15)]" />
                </div>
                
                {/* Translucent banner with specialty and CRM */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 via-primary/75 to-primary/50 backdrop-blur-sm px-4 py-4">
                  <p className="text-white font-display font-bold text-sm sm:text-base text-center">
                    Dra. Vaine Segalla Zappani
                  </p>
                  <p className="text-accent text-xs sm:text-sm text-center font-medium">
                    Clínico Geral • Emagrecimento e Saúde Metabólica
                  </p>
                  <p className="text-white/80 text-xs text-center mt-1">
                    CRM-SP 273203
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
