# ESTÚDIO CONCRETO — Landing Page Brutalist

Landing page em React para empresa de arquitetura, seguindo os princípios do design Industrial Brutalist.

## Características

- **React + Vite** para desenvolvimento rápido
- **Framer Motion** para animações fluidas
- **Design Brutalist** com estética Swiss Industrial Print
- **Totalmente funcional** com navegação, formulários e validação
- **Responsivo** para todos os dispositivos

## Funcionalidades

- ✓ Navegação entre seções com animações
- ✓ Contador animado de estatísticas
- ✓ Cards de serviços expansíveis
- ✓ Galeria de projetos com hover effects
- ✓ Formulário de contato completo com validação
- ✓ Feedback visual de sucesso/erro
- ✓ Design system brutalist rigoroso

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:5173

## Build

```bash
npm run build
```

## Estrutura

```
src/
├── components/
│   ├── Navigation.jsx      # Navegação principal
│   ├── Hero.jsx            # Seção hero com título massivo
│   ├── DataGrid.jsx        # Grid de estatísticas animadas
│   ├── Manifesto.jsx       # Seção de metodologia
│   ├── Services.jsx        # Cards de serviços expansíveis
│   ├── Projects.jsx        # Galeria de projetos
│   ├── ContactForm.jsx     # Formulário funcional
│   └── Footer.jsx          # Rodapé
├── App.jsx                 # Componente principal
├── main.jsx               # Entry point
└── index.css              # Estilos brutalist

```

## Design System

- **Paleta**: Papel não branqueado (#F4F4F0) + Tinta carbono (#0A0A0A)
- **Acento**: Vermelho aviação (#E61919)
- **Tipografia Macro**: Inter Black (títulos estruturais)
- **Tipografia Micro**: JetBrains Mono (dados técnicos)
- **Grid**: Rígido com compartimentalização visível
- **Cantos**: 90° absolutos (zero border-radius)

## Tecnologias

- React 18
- Vite
- Framer Motion
- CSS Grid/Flexbox
