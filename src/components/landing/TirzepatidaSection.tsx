import { Info, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, scaleIn } from "@/hooks/useScrollAnimation";

const TirzepatidaSection = () => {
  return (
    <section className="py-24 md:py-32 section-muted overflow-hidden">
      <div className="container">
        <motion.div 
          className="max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div className="text-center mb-16" variants={staggerItem}>
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-primary/10 rounded-full text-primary mb-6">
              <Info className="w-5 h-5" />
              <span className="text-sm font-bold uppercase tracking-wider">Informação Médica</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-display font-black text-foreground leading-tight">
              O que é a <span className="text-gradient-gold">Tirzepatida</span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <motion.div 
              className="bg-card rounded-2xl p-8 border border-border shadow-lg hover:shadow-xl transition-shadow duration-300"
              variants={staggerItem}
              whileHover={{ y: -5 }}
            >
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">O que é?</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                A Tirzepatida é um medicamento aprovado para tratamento de obesidade que atua no controle do apetite e metabolismo. É uma ferramenta clínica que, quando bem indicada, pode auxiliar no processo de emagrecimento.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-card rounded-2xl p-8 border border-border shadow-lg hover:shadow-xl transition-shadow duration-300"
              variants={staggerItem}
              whileHover={{ y: -5 }}
            >
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Importante saber</h3>
              <ul className="space-y-4">
                {[
                  "Não é indicada para todas as pessoas",
                  "Requer avaliação médica prévia",
                  "Resultados dependem de indicação correta"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
          
          <motion.div 
            className="relative"
            variants={scaleIn}
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-accent/20 to-primary/20 rounded-3xl blur-xl" />
            <div className="relative bg-primary rounded-2xl p-10 text-center">
              <p className="text-2xl md:text-3xl font-display font-bold text-white">
                "Tirzepatida não é milagre.{" "}
                <span className="text-accent">É ferramenta clínica</span>{" "}
                quando bem indicada."
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TirzepatidaSection;
