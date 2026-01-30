import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/hooks/useScrollAnimation";

const consultationIncludes = [
  "Avaliação clínica completa",
  "Histórico de saúde detalhado",
  "Análise corporal individualizada",
  "Definição de estratégia personalizada",
  "Monitoramento e ajustes contínuos",
];

const DoctorRoleSection = () => {
  return (
    <section className="py-24 md:py-32 section-light overflow-hidden">
      <div className="container">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-6xl font-display font-black text-foreground mb-6 leading-tight"
            variants={staggerItem}
          >
            Emagrecimento seguro começa com{" "}
            <span className="text-gradient-gold">avaliação médica</span>
          </motion.h2>
          
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground mb-16"
            variants={staggerItem}
          >
            O valor está na orientação médica especializada, não apenas no medicamento. A consulta inclui:
          </motion.p>
          
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={staggerContainer}
          >
            {consultationIncludes.map((item, index) => (
              <motion.div 
                key={index}
                className="flex items-center gap-4 p-5 bg-secondary rounded-xl text-left group hover:shadow-lg transition-all duration-300"
                variants={staggerItem}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-accent/30 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
                <span className="text-foreground font-semibold">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DoctorRoleSection;
