import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const DataCell = ({ label, targetValue, delay }) => {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = targetValue / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= targetValue) {
        setValue(targetValue)
        clearInterval(timer)
      } else {
        setValue(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [targetValue])

  return (
    <motion.div
      className="data-cell"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="data-label">{label}</div>
      <div className="data-value">{value.toLocaleString('pt-BR')}</div>
    </motion.div>
  )
}

const DataGrid = () => {
  const data = [
    { label: 'PROJETOS CONCLUÍDOS', value: 147 },
    { label: 'ANOS DE EXPERIÊNCIA', value: 5 },
    { label: 'M² CONSTRUÍDOS', value: 89420 },
    { label: 'PRÊMIOS NACIONAIS', value: 12 }
  ]

  return (
    <section className="data-section">
      <div className="data-grid">
        {data.map((item, index) => (
          <DataCell
            key={index}
            label={item.label}
            targetValue={item.value}
            delay={index * 0.1}
          />
        ))}
      </div>
    </section>
  )
}

export default DataGrid
