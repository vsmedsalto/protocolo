import { AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, fadeInLeft, fadeInRight } from "@/hooks/useScrollAnimation";

const risks = [
  "Náuseas intensas",
  "Vômitos frequentes",
  "Hipoglicemia",
  "Perda de massa muscular",
  "Abandono precoce do tratamento",
];

const RiskSection = () => {
  return (
    <section className="py-24 md:py-32 bg-primary text-primary-foreground overflow-hidden" id="tratamento">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 rounded-full text-accent mb-6"
              variants={staggerItem}
            >
              <AlertTriangle className="w-5 h-5" />
              <span className="text-sm font-bold uppercase tracking-wider">Atenção</span>
            </motion.div>
            
            <motion.h2 
              className="text-3xl md:text-4xl lg:text-6xl font-display font-black text-white mb-6 leading-tight"
              variants={staggerItem}
            >
              O risco de usar medicamentos{" "}
              <span className="text-accent">sem acompanhamento médico</span>
            </motion.h2>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInLeft}
            >
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                A Tirzepatida é um medicamento sério. Quando usada sem avaliação médica adequada, pode causar efeitos indesejados e comprometer sua saúde.
              </p>
              
              <motion.div 
                className="space-y-3"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {risks.map((risk, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all duration-300"
                    variants={staggerItem}
                    whileHover={{ x: 10 }}
                  >
                    <div className="w-3 h-3 bg-accent rounded-full flex-shrink-0 group-hover:scale-125 transition-transform" />
                    <span className="text-white font-medium text-lg">{risk}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInRight}
            >
              <div className="absolute -inset-4 bg-accent/20 rounded-3xl blur-2xl" />
              <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-10">
                <blockquote className="text-2xl md:text-3xl font-display font-bold text-white leading-relaxed mb-6">
                  "O medicamento não substitui o médico. O acompanhamento médico é o que torna o tratamento{" "}
                  <span className="text-accent">seguro</span>."
                </blockquote>
                <p className="text-white/70 text-lg">
                  O maior risco não é o medicamento — é o uso errado.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RiskSection;
