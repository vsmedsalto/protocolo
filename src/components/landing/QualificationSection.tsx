import { CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, fadeInLeft, fadeInRight } from "@/hooks/useScrollAnimation";

const forYou = [
  "Pessoas que buscam emagrecimento com saúde",
  "Quem quer resultado sustentável a longo prazo",
  "Quem aceita acompanhamento médico contínuo",
];

const notForYou = [
  "Quem busca solução rápida sem compromisso",
  "Automedicação sem orientação profissional",
];

const QualificationSection = () => {
  return (
    <section className="py-24 md:py-32 section-muted overflow-hidden">
      <div className="container">
        <motion.div 
          className="max-w-5xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div className="text-center mb-16" variants={staggerItem}>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-display font-black text-foreground">
              Para quem é esse <span className="text-gradient-gold">tratamento?</span>
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-10 text-white"
              variants={fadeInLeft}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                Para você se:
              </h3>
              <ul className="space-y-5">
                {forYou.map((item, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-4 p-4 bg-white/10 rounded-xl"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-lg font-medium">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div 
              className="bg-card rounded-3xl p-10 border border-border shadow-lg"
              variants={fadeInRight}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-2xl font-display font-bold text-muted-foreground mb-8 flex items-center gap-3">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                  <XCircle className="w-6 h-6" />
                </div>
                Não é para você se:
              </h3>
              <ul className="space-y-5">
                {notForYou.map((item, index) => (
                  <motion.li 
                    key={index} 
                    className="flex items-start gap-4 p-4 bg-muted rounded-xl"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <XCircle className="w-6 h-6 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-lg">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QualificationSection;
