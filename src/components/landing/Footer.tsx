import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-16 bg-foreground text-background">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-display font-black mb-2">VSMED</h3>
              <p className="text-xl font-semibold text-background/90">Dra. Vaine Segalla Zappani</p>
              <p className="text-background/60">CRM-SP 273203</p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-background/80 text-lg font-medium">WhatsApp</p>
              <p className="text-2xl font-bold text-accent">(11) 94042-1514</p>
            </div>
          </motion.div>
          
          <div className="border-t border-background/20 pt-10">
            <p className="text-sm text-background/50 text-center max-w-3xl mx-auto leading-relaxed">
              Este site tem caráter informativo e não substitui uma consulta médica. 
              Os resultados do tratamento podem variar de acordo com as características individuais de cada paciente. 
              Agende uma avaliação médica para informações personalizadas.
            </p>
          </div>
          
          <div className="text-center mt-10">
            <p className="text-xs text-background/30">
              © {new Date().getFullYear()} VSMED - Dra. Vaine Segalla Zappani. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
