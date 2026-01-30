import { Shield, Activity, Brain, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/hooks/useScrollAnimation";

const safetyPoints = [
  {
    icon: Shield,
    title: "Prescrição ética",
    description: "Medicamentos indicados apenas quando clinicamente apropriado.",
  },
  {
    icon: Activity,
    title: "Acompanhamento contínuo",
    description: "Monitoramento regular para garantir segurança e eficácia.",
  },
  {
    icon: Brain,
    title: "Decisões baseadas em ciência",
    description: "Condutas fundamentadas em evidências científicas atualizadas.",
  },
  {
    icon: Heart,
    title: "Respeito à individualidade",
    description: "Cada paciente é única e merece tratamento personalizado.",
  },
];

const SafetySection = () => {
  return (
    <section className="py-24 md:py-32 section-light overflow-hidden">
      <div className="container">
        <motion.div 
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div className="text-center mb-16" variants={staggerItem}>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-display font-black text-foreground mb-6">
              Tratamento com{" "}
              <span className="text-gradient-gold">responsabilidade médica</span>
            </h2>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {safetyPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div 
                  key={index}
                  className="bg-card rounded-2xl p-8 border border-border shadow-lg hover:shadow-2xl transition-all duration-500 text-center group"
                  variants={staggerItem}
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-accent/30 group-hover:to-primary/30 transition-all duration-300">
                    <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">{point.title}</h3>
                  <p className="text-muted-foreground">{point.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SafetySection;
