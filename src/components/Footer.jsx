import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="footer">
      <motion.div 
        className="footer-content"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="footer-left">
          <span>© 2026 ESTÚDIO CONCRETO</span>
          <span>TODOS OS DIREITOS RESERVADOS</span>
        </div>
        <div className="footer-right">
          <span>CAU/SP 147.892-1</span>
          <span>CREA/SP 5062.147.893</span>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer
