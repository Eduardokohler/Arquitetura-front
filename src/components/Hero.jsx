import { motion } from 'framer-motion'

const Hero = () => {
  const metaItems = [
    '/// PROJETOS RESIDENCIAIS',
    '/// COMERCIAIS',
    '/// INDUSTRIAIS'
  ]

  return (
    <section className="hero">
      <motion.div 
        className="hero-number"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        01
      </motion.div>
      
      <motion.h1 
        className="hero-title"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        ARQUITETURA<br/>ESTRUTURAL
      </motion.h1>
      
      <div className="hero-meta">
        {metaItems.map((item, index) => (
          <motion.span
            key={index}
            className="meta-item"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
          >
            {item}
          </motion.span>
        ))}
      </div>
    </section>
  )
}

export default Hero
