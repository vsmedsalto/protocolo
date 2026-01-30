import { motion } from "framer-motion";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, staggerItem } from "@/hooks/useScrollAnimation";
import aboutImage from "@/assets/dra-vaine-about.png";

const AboutDoctorSection = () => {
  return (
    <section className="py-24 md:py-32 section-muted overflow-hidden" id="sobre">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <motion.div 
              className="relative"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInLeft}
            >
              <div className="relative">
                {/* Decorative elements */}
                <div className="absolute -top-6 -left-6 w-full h-full border-2 border-accent/30 rounded-3xl" />
                <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 bg-gradient-to-br from-accent/20 to-transparent rounded-3xl" />
                
                <img 
                  src={aboutImage} 
                  alt="Dra. Vaine Segalla Zappani"
                  className="relative w-full rounded-3xl shadow-2xl"
                />
              </div>
            </motion.div>
            
            {/* Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.span 
                className="inline-block text-accent font-bold text-sm uppercase tracking-widest mb-4"
                variants={staggerItem}
              >
                Especialista
              </motion.span>
              
              <motion.h2 
                className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-foreground mb-4"
                variants={staggerItem}
              >
                Dra. Vaine
                <br />
                <span className="text-gradient-gold">Segalla Zappani</span>
              </motion.h2>
              
              <motion.p 
                className="text-lg text-primary font-bold mb-2"
                variants={staggerItem}
              >
                Médica especialista em emagrecimento
              </motion.p>
              
              <motion.p 
                className="text-muted-foreground mb-8"
                variants={staggerItem}
              >
                CRM-SP 273203 | Clínica Geral | Emagrecimento e Saúde Metabólica
              </motion.p>
              
              <motion.p 
                className="text-muted-foreground leading-relaxed mb-8 text-lg"
                variants={staggerItem}
              >
                Com abordagem humanizada e baseada em evidências científicas, 
                acredito que cada paciente é única e merece um tratamento que 
                respeite suas necessidades individuais.
              </motion.p>
              
              <motion.blockquote 
                className="relative border-l-4 border-accent pl-6 py-4"
                variants={staggerItem}
              >
                <p className="text-2xl md:text-3xl font-display font-bold text-foreground italic">
                  "Por aqui, cada atendimento é um{" "}
                  <span className="text-gradient-gold">encontro</span>{" "}
                  com um propósito:{" "}
                  <span className="text-gradient-gold">cuidar de você</span>"
                </p>
              </motion.blockquote>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDoctorSection;
