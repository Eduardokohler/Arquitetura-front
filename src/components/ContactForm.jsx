import { motion } from 'framer-motion'
import { useState } from 'react'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const projectTypes = [
    'RESIDENCIAL',
    'COMERCIAL',
    'INDUSTRIAL',
    'CONSULTORIA',
    'OUTRO'
  ]

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'NOME OBRIGATÓRIO'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'EMAIL OBRIGATÓRIO'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'EMAIL INVÁLIDO'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'TELEFONE OBRIGATÓRIO'
    }
    
    if (!formData.projectType) {
      newErrors.projectType = 'SELECIONE O TIPO'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'MENSAGEM OBRIGATÓRIA'
    }
    
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true)
      
      // Simula envio
      setTimeout(() => {
        setIsSubmitting(false)
        setIsSubmitted(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          projectType: '',
          message: ''
        })
        
        setTimeout(() => {
          setIsSubmitted(false)
        }, 5000)
      }, 2000)
    } else {
      setErrors(newErrors)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Limpa erro do campo ao digitar
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <section className="contact-form-section">
      <motion.div
        className="contact-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2 
          className="section-header"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          [ SOLICITAR ORÇAMENTO ]
        </motion.h2>

        {isSubmitted ? (
          <motion.div
            className="success-message"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="success-icon">✓</div>
            <div className="success-text">
              MENSAGEM ENVIADA COM SUCESSO
              <br/>
              <span>RETORNAREMOS EM ATÉ 24H</span>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-grid">
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="form-label">
                  NOME COMPLETO {errors.name && <span className="error">/// {errors.name}</span>}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="[ SEU NOME ]"
                />
              </motion.div>

              <motion.div 
                className="form-group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <label className="form-label">
                  EMAIL {errors.email && <span className="error">/// {errors.email}</span>}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="[ SEU@EMAIL.COM ]"
                />
              </motion.div>

              <motion.div 
                className="form-group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="form-label">
                  TELEFONE {errors.phone && <span className="error">/// {errors.phone}</span>}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="[ (11) 99999-9999 ]"
                />
              </motion.div>

              <motion.div 
                className="form-group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="form-label">
                  TIPO DE PROJETO {errors.projectType && <span className="error">/// {errors.projectType}</span>}
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className={`form-input ${errors.projectType ? 'error' : ''}`}
                >
                  <option value="">[ SELECIONE ]</option>
                  {projectTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </motion.div>
            </div>

            <motion.div 
              className="form-group form-group-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <label className="form-label">
                MENSAGEM {errors.message && <span className="error">/// {errors.message}</span>}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`form-textarea ${errors.message ? 'error' : ''}`}
                placeholder="[ DESCREVA SEU PROJETO ]"
                rows="6"
              />
            </motion.div>

            <motion.button
              type="submit"
              className="form-submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {isSubmitting ? '[ ENVIANDO... ]' : '[ ENVIAR SOLICITAÇÃO ]'}
            </motion.button>
          </form>
        )}

        <motion.div 
          className="contact-info-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="contact-info-block">
            <div className="contact-info-label">ENDEREÇO</div>
            <div className="contact-info-data">
              RUA AUGUSTA, 1234<br/>
              CONSOLAÇÃO — SÃO PAULO/SP<br/>
              CEP 01304-001
            </div>
          </div>
          
          <div className="contact-info-block">
            <div className="contact-info-label">CONTATO DIRETO</div>
            <div className="contact-info-data">
              +55 11 3456-7890<br/>
              CONTATO@ESTUDIOCONCRETO.COM.BR<br/>
              SEG-SEX 09:00-18:00
            </div>
          </div>
          
          <div className="contact-info-block">
            <div className="contact-info-label">REDES SOCIAIS</div>
            <div className="contact-info-data">
              INSTAGRAM: @ESTUDIOCONCRETO<br/>
              LINKEDIN: ESTÚDIO CONCRETO<br/>
              BEHANCE: ESTUDIOCONCRETO
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default ContactForm
