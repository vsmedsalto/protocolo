import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/hooks/useScrollAnimation";

const steps = [
  {
    number: "01",
    title: "Consulta médica",
    description: "Primeiro contato para entender suas necessidades e histórico.",
  },
  {
    number: "02",
    title: "Avaliação completa",
    description: "Análise clínica detalhada e exames quando necessário.",
  },
  {
    number: "03",
    title: "Definição do plano",
    description: "Estratégia personalizada baseada na sua realidade.",
  },
  {
    number: "04",
    title: "Início do tratamento",
    description: "Começo do tratamento com suporte médico contínuo.",
  },
  {
    number: "05",
    title: "Acompanhamento",
    description: "Monitoramento e adaptações ao longo da jornada.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-24 md:py-32 section-light overflow-hidden" id="como-funciona">
      <div className="container">
        <motion.div 
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div className="text-center mb-20" variants={staggerItem}>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-display font-black text-foreground mb-6">
              Como funciona o <span className="text-gradient-gold">tratamento</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Um processo estruturado e seguro, respeitando o seu ritmo.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-5 gap-4 md:gap-6">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                className="relative group"
                variants={staggerItem}
                whileHover={{ y: -10 }}
              >
                {/* Connection line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-accent to-accent/30" />
                )}
                
                <div className="relative bg-card rounded-2xl p-6 border border-border shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent to-gold-dark rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-xl font-display font-black text-white">{step.number}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
