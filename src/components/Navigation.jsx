import { motion } from 'framer-motion'

const Navigation = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'home', label: '[ ESTÚDIO CONCRETO ]' },
    { id: 'projetos', label: 'PROJETOS' },
    { id: 'servicos', label: 'SERVIÇOS' },
    { id: 'contato', label: 'CONTATO' }
  ]

  return (
    <nav className="nav-grid">
      {navItems.map((item, index) => (
        <motion.div
          key={item.id}
          className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
          onClick={() => setActiveSection(item.id)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          {item.label}
        </motion.div>
      ))}
      <motion.div 
        className="nav-item nav-meta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.5 }}
      >
        EST. 2019 / SÃO PAULO
      </motion.div>
    </nav>
  )
}

export default Navigation
