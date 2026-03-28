import { motion } from 'framer-motion'
import { useState } from 'react'

const ServiceCard = ({ service, index }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      className="service-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="service-id">{service.id}</div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-desc">{service.desc}</p>
      
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: isExpanded ? 'auto' : 0,
          opacity: isExpanded ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        style={{ overflow: 'hidden' }}
      >
        <div className="service-details">
          <div className="service-detail-label">/// ENTREGÁVEIS</div>
          <ul className="service-list">
            {service.deliverables.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div className="service-detail-label">/// PRAZO MÉDIO</div>
          <div className="service-timeline">{service.timeline}</div>
        </div>
      </motion.div>
      
      <div className="service-expand">
        {isExpanded ? '[ - ]' : '[ + ]'}
      </div>
    </motion.div>
  )
}

const Services = () => {
  const services = [
    {
      id: 'S-01',
      title: 'PROJETO ARQUITETÔNICO',
      desc: 'Desenvolvimento completo desde estudos preliminares até projeto executivo',
      deliverables: [
        'Estudo preliminar',
        'Anteprojeto',
        'Projeto legal',
        'Projeto executivo',
        'Detalhamento técnico'
      ],
      timeline: '3-6 MESES'
    },
    {
      id: 'S-02',
      title: 'PROJETO ESTRUTURAL',
      desc: 'Cálculo e dimensionamento de estruturas em concreto, aço e madeira',
      deliverables: [
        'Análise estrutural',
        'Dimensionamento',
        'Detalhamento de armaduras',
        'Memorial de cálculo',
        'ART técnica'
      ],
      timeline: '2-4 MESES'
    },
    {
      id: 'S-03',
      title: 'GERENCIAMENTO DE OBRA',
      desc: 'Acompanhamento técnico e controle de qualidade durante execução',
      deliverables: [
        'Cronograma físico-financeiro',
        'Vistorias técnicas',
        'Controle de qualidade',
        'Gestão de fornecedores',
        'Relatórios mensais'
      ],
      timeline: 'CONFORME OBRA'
    },
    {
      id: 'S-04',
      title: 'CONSULTORIA TÉCNICA',
      desc: 'Análise de viabilidade, laudos técnicos e perícias especializadas',
      deliverables: [
        'Estudo de viabilidade',
        'Laudos técnicos',
        'Perícias estruturais',
        'Análise de patologias',
        'Pareceres técnicos'
      ],
      timeline: '1-2 MESES'
    }
  ]

  return (
    <section className="services">
      <motion.h2 
        className="section-header"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        [ SERVIÇOS ]
      </motion.h2>
      
      <div className="services-grid">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Services
