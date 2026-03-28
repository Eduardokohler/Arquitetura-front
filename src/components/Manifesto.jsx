import { motion } from 'framer-motion'

const Manifesto = () => {
  return (
    <section className="manifesto">
      <motion.div 
        className="manifesto-marker"
        initial={{ opacity: 0, rotate: -90 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        ®
      </motion.div>
      
      <motion.div 
        className="manifesto-content"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="manifesto-title">METODOLOGIA</h2>
        <p className="manifesto-text">
          Desenvolvemos projetos arquitetônicos que priorizam a honestidade estrutural, 
          a funcionalidade absoluta e a expressão material. Cada elemento possui propósito. 
          Cada linha define espaço. Rejeitamos ornamentação supérflua em favor da 
          clareza construtiva.
        </p>
        <div className="manifesto-signature">
          <span>DIRETOR TÉCNICO</span>
          <span className="signature-name">RICARDO ALMEIDA</span>
        </div>
      </motion.div>
    </section>
  )
}

export default Manifesto
