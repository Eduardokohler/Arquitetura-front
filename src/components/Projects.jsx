import { motion } from 'framer-motion'
import { useState } from 'react'

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="project-image">
        <div className="project-overlay" style={{ opacity: isHovered ? 0.9 : 0 }}>
          <div className="project-overlay-text">[ VER PROJETO ]</div>
        </div>
      </div>
      
      <div className="project-info">
        <div className="project-id">{project.id}</div>
        <h3 className="project-title">{project.title}</h3>
        <div className="project-meta">
          <span>{project.location}</span>
          <span>{project.area}</span>
          <span>{project.year}</span>
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  const projects = [
    {
      id: 'P-001',
      title: 'RESIDÊNCIA MINIMALISTA',
      location: 'SÃO PAULO/SP',
      area: '420M²',
      year: '2024'
    },
    {
      id: 'P-002',
      title: 'EDIFÍCIO COMERCIAL AXIS',
      location: 'CAMPINAS/SP',
      area: '2.840M²',
      year: '2023'
    },
    {
      id: 'P-003',
      title: 'GALPÃO INDUSTRIAL TECH',
      location: 'JUNDIAÍ/SP',
      area: '5.200M²',
      year: '2023'
    },
    {
      id: 'P-004',
      title: 'LOFT URBANO CENTRO',
      location: 'SÃO PAULO/SP',
      area: '180M²',
      year: '2024'
    },
    {
      id: 'P-005',
      title: 'COMPLEXO CORPORATIVO',
      location: 'SANTOS/SP',
      area: '8.900M²',
      year: '2022'
    },
    {
      id: 'P-006',
      title: 'CASA DE CAMPO MODERNA',
      location: 'ATIBAIA/SP',
      area: '650M²',
      year: '2024'
    }
  ]

  return (
    <section className="projects">
      <motion.h2 
        className="section-header"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        [ PROJETOS SELECIONADOS ]
      </motion.h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default Projects
