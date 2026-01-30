import { XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, fadeInUp } from "@/hooks/useScrollAnimation";

const painPoints = [
  "Dietas que funcionam por pouco tempo",
  "Remédios usados sem orientação",
  "Peso que vai e volta",
  "Medo de tentar algo novo e piorar a saúde",
  "Frustração e cansaço emocional",
];

const PainSection = () => {
  return (
    <section className="py-24 md:py-32 section-light overflow-hidden">
      <div className="container">
        <motion.div 
          className="max-w-3xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-6xl font-display font-black text-foreground mb-6 leading-tight"
            variants={staggerItem}
          >
            Se você já tentou de tudo e nada dura,{" "}
            <span className="text-gradient-gold">o problema não é você</span>
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground mb-12"
            variants={staggerItem}
          >
            Você não está sozinha. Muitas pessoas passam pela mesma frustração:
          </motion.p>
          
          <motion.div 
            className="grid gap-4 max-w-xl mx-auto"
            variants={staggerContainer}
          >
            {painPoints.map((point, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-4 p-5 bg-muted rounded-xl text-left group hover:bg-accent/10 transition-colors duration-300"
                variants={staggerItem}
                whileHover={{ x: 10 }}
              >
                <XCircle className="w-6 h-6 text-accent flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-foreground font-medium text-lg">{point}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PainSection;
