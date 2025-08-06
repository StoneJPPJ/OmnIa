import React, { useState, useEffect } from 'react'
import './App.css'
import PromptPage from '../promptpage/PromptPage'

// Componente Header/Navigation
const Header = ({ onNavigateToPrompt }) => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              OmnIA
            </div>
            <nav className="hidden md:flex space-x-6">
              <a href="#platform" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Plataforma</a>
              <a href="#capabilities" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Capacidades</a>
              <a href="#integrations" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Integrações</a>
              <a href="#research" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Pesquisa</a>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Documentação
            </button>
            <button 
              onClick={onNavigateToPrompt}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200"
            >
              Experimentar
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

// Componente Carrossel de Empresas de IA
const AICompaniesCarousel = () => {
  const companies = [
    "OpenAI", "Anthropic", "Google", "Meta", "Cohere", "Mistral", "Perplexity", "Stability AI", "Hugging Face", "Replicate"
  ]
  
  return (
    <div className="relative overflow-hidden w-full py-4">
      {/* Gradiente para criar efeito de fade nas bordas */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50 to-transparent z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 to-transparent z-10"></div>
      
      {/* Carrossel infinito */}
      <div className="flex animate-scroll whitespace-nowrap">
        {/* Primeira passada das empresas */}
        {companies.map((company, index) => (
          <div
            key={`first-${index}`}
            className="inline-flex items-center justify-center px-8 text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors duration-300"
          >
            {company}
          </div>
        ))}
        {/* Segunda passada das empresas para continuidade */}
        {companies.map((company, index) => (
          <div
            key={`second-${index}`}
            className="inline-flex items-center justify-center px-8 text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors duration-300"
          >
            {company}
          </div>
        ))}
             </div>
     </div>
  )
}

// Componente Hero Section
const HeroSection = ({ onNavigateToPrompt }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
            Orquestração Inteligente de IA
          </div>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold text-gray-900 mb-8 leading-tight">
          IA Orquestrada para
          <br />
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
            Resultados Reais
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
          Nossa plataforma conecta e coordena as melhores IAs do mercado para executar 
          tarefas complexas de forma automática e inteligente.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <button 
            onClick={onNavigateToPrompt}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Experimentar Plataforma
          </button>
          <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200">
            Ver Demonstração
          </button>
        </div>
        
        <div className="text-sm text-gray-500 mb-8">
          Integrado com as principais plataformas de IA
        </div>
        
        <AICompaniesCarousel />
      </div>
    </section>
  )
}

// Componente Platform Overview
const PlatformSection = () => {
  const [activeTab, setActiveTab] = useState(0)
  
  const capabilities = [
    {
      title: "Orquestração Inteligente",
      description: "Sistema neural que analisa requisições e seleciona automaticamente a combinação ideal de IAs",
      code: `// Exemplo de orquestração automática
const task = "Criar logo e campanha de marketing"
const result = await omnia.orchestrate({
  input: task,
  context: userContext,
  preferences: brandGuidelines
})

// OmnIA automaticamente:
// 1. Analisa a complexidade da tarefa
// 2. Seleciona DALL-E para logo + GPT-4 para copy
// 3. Coordena execução sequencial e paralela
// 4. Valida consistência entre outputs`,
      metrics: ["99.7% precisão na seleção", "3.2s tempo médio", "15+ IAs integradas"]
    },
    {
      title: "Execução Multimodal",
      description: "Processa texto, imagem, código e áudio simultaneamente com coordenação inteligente",
      code: `// Processamento multimodal coordenado
const workflow = omnia.createWorkflow({
  stages: [
    { type: 'analysis', models: ['gpt-4-vision', 'claude-3'] },
    { type: 'generation', models: ['dall-e-3', 'midjourney'] },
    { type: 'optimization', models: ['code-davinci', 'copilot'] }
  ],
  coordination: 'adaptive',
  quality_gates: ['consistency', 'brand_alignment']
})`,
      metrics: ["4 modalidades", "Paralelo + Sequencial", "Validação automática"]
    },
    {
      title: "Aprendizado Contínuo",
      description: "Sistema adapta-se aos padrões de uso e melhora a orquestração baseado em feedback",
      code: `// Sistema de aprendizado adaptativo
omnia.feedback({
  taskId: "task_12345",
  rating: 9,
  improvements: ["logo mais minimalista", "tom mais técnico"]
})

// O sistema aprende e ajusta:
// - Preferências de estilo
// - Combinações de IA mais eficazes
// - Padrões de qualidade por domínio`,
      metrics: ["Melhoria contínua", "Feedback loop", "Personalização"]
    }
  ]
  
  return (
    <section id="platform" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Plataforma de <span className="text-blue-600">Orquestração</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Engine proprietário que coordena múltiplas IAs para executar tarefas complexas 
            com precisão e eficiência sem precedentes.
          </p>
        </div>
        
        <div className="bg-gray-50 rounded-2xl p-8 mb-16">
          <div className="flex border-b border-gray-200 mb-8">
            {capabilities.map((cap, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex-1 px-6 py-4 text-left transition-all duration-200 ${
                  activeTab === index 
                    ? 'border-b-2 border-blue-500 bg-white rounded-t-lg' 
                    : 'hover:bg-gray-100'
                }`}
              >
                <div className="font-semibold text-gray-900">{cap.title}</div>
                <div className="text-sm text-gray-600 mt-1">{cap.description}</div>
              </button>
            ))}
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {capabilities[activeTab].title}
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                {capabilities[activeTab].description}
              </p>
              
              <div className="space-y-4">
                {capabilities[activeTab].metrics.map((metric, index) => (
                  <div key={index} className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                    {metric}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gray-900 rounded-lg p-6 overflow-hidden">
              <div className="flex items-center mb-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-gray-400 text-sm ml-4">omnia-engine.js</div>
              </div>
              <pre className="text-green-400 text-sm leading-relaxed overflow-x-auto">
                {capabilities[activeTab].code}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Componente Live Demo
const LiveDemoSection = () => {
  const [isRunning, setIsRunning] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  
  const demoSteps = [
    { 
      action: "Analisando requisição...", 
      detail: "IA coordenadora interpretando: 'Criar identidade visual completa'",
      time: "0.2s"
    },
    { 
      action: "Selecionando IAs especializadas...", 
      detail: "DALL-E 3 para logo + Midjourney para variações + GPT-4 para guidelines",
      time: "0.5s"
    },
    { 
      action: "Executando em paralelo...", 
      detail: "3 IAs trabalhando simultaneamente com coordenação",
      time: "2.1s"
    },
    { 
      action: "Validando consistência...", 
      detail: "Verificando alinhamento de estilo e brand guidelines",
      time: "0.4s"
    },
    { 
      action: "Resultado entregue", 
      detail: "Logo + variações + manual de marca + assets prontos",
      time: "3.2s total"
    }
  ]
  
  const runDemo = () => {
    setIsRunning(true)
    setCurrentStep(0)
    
    demoSteps.forEach((_, index) => {
      setTimeout(() => {
        setCurrentStep(index + 1)
        if (index === demoSteps.length - 1) {
          setTimeout(() => setIsRunning(false), 1000)
        }
      }, (index + 1) * 800)
    })
  }
  
  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Demonstração <span className="text-blue-600">Ao Vivo</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Veja nossa engine de orquestração em ação processando uma tarefa complexa em tempo real.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gray-900 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-gray-300 font-mono text-sm">omnia-console</div>
              </div>
              <button 
                onClick={runDemo}
                disabled={isRunning}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
              >
                {isRunning ? 'Executando...' : 'Executar Demo'}
              </button>
            </div>
            
            <div className="p-8">
              <div className="mb-6">
                <div className="text-sm text-gray-500 mb-2">Input:</div>
                <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm">
                  "Criar uma identidade visual completa para startup de IA, incluindo logo, paleta de cores e guidelines"
                </div>
              </div>
              
              <div className="space-y-4">
                {demoSteps.map((step, index) => (
                  <div key={index} className={`flex items-center space-x-4 p-4 rounded-lg transition-all duration-500 ${
                    currentStep > index ? 'bg-green-50 border border-green-200' :
                    currentStep === index ? 'bg-blue-50 border border-blue-200' :
                    'bg-gray-50 border border-gray-200'
                  }`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      currentStep > index ? 'bg-green-500 text-white' :
                      currentStep === index ? 'bg-blue-500 text-white' :
                      'bg-gray-300 text-gray-600'
                    }`}>
                      {currentStep > index ? '✓' : index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{step.action}</div>
                      <div className="text-sm text-gray-600">{step.detail}</div>
                    </div>
                    <div className="text-sm text-gray-500 font-mono">{step.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Componente Architecture
const ArchitectureSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Arquitetura <span className="text-blue-600">Avançada</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Engine proprietário construído para escala, precisão e performance em cenários críticos.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: "🧠",
              title: "Neural Router",
              description: "Sistema neural que analisa tarefas e roteia para IAs especializadas",
              specs: ["Sub-segundo", "99.7% precisão", "Auto-adaptável"]
            },
            {
              icon: "⚡",
              title: "Execution Engine",
              description: "Coordena execução paralela e sequencial com balanceamento inteligente",
              specs: ["Paralelo/Serial", "Load balancing", "Fault tolerance"]
            },
            {
              icon: "🔄",
              title: "Quality Gates",
              description: "Validação automática de consistência e qualidade entre outputs",
              specs: ["Multi-layer", "Real-time", "Customizável"]
            },
            {
              icon: "📊",
              title: "Analytics Layer",
              description: "Monitoramento em tempo real com insights de performance e uso",
              specs: ["Real-time", "Predictive", "Actionable"]
            }
          ].map((component, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300">
              <div className="text-4xl mb-4">{component.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{component.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{component.description}</p>
              <div className="space-y-2">
                {component.specs.map((spec, specIndex) => (
                  <div key={specIndex} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div>
                    {spec}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">Infraestrutura de Nível Enterprise</h3>
          <p className="text-xl opacity-90 mb-8 max-w-3xl mx-auto">
            Construído para suportar milhões de requisições com SLA de 99.9% e latência sub-segundo.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="opacity-90">Uptime SLA</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">&lt;800ms</div>
              <div className="opacity-90">Latência média</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50M+</div>
              <div className="opacity-90">Requisições/mês</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Componente Integration Partners
const IntegrationsSection = () => {
  const integrations = [
    { name: "OpenAI", category: "LLM", status: "Produção", logo: "🤖" },
    { name: "Anthropic Claude", category: "LLM", status: "Produção", logo: "🧠" },
    { name: "Google Gemini", category: "Multimodal", status: "Beta", logo: "💎" },
    { name: "Meta Llama", category: "LLM", status: "Produção", logo: "🦙" },
    { name: "DALL-E 3", category: "Imagem", status: "Produção", logo: "🎨" },
    { name: "Midjourney", category: "Imagem", status: "Produção", logo: "🖼️" },
    { name: "GitHub Copilot", category: "Código", status: "Produção", logo: "👨‍💻" },
    { name: "ElevenLabs", category: "Áudio", status: "Beta", logo: "🔊" }
  ]
  
  return (
    <section id="integrations" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Ecossistema de <span className="text-blue-600">Integrações</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conectado às principais plataformas de IA do mercado com APIs nativas e otimizações específicas.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {integrations.map((integration, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200">
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">{integration.logo}</div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  integration.status === 'Produção' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {integration.status}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 mb-1">{integration.name}</h3>
              <p className="text-sm text-gray-600">{integration.category}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
            Ver Todas as Integrações
          </button>
        </div>
      </div>
    </section>
  )
}

// Componente CTA Final
const CTASection = ({ onNavigateToPrompt }) => {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-bold mb-6">
          Pronto para Revolucionar seu Workflow?
        </h2>
        <p className="text-xl mb-12 opacity-90 leading-relaxed">
          Junte-se aos desenvolvedores e empresas que estão construindo o futuro com orquestração inteligente de IA.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <button 
            onClick={onNavigateToPrompt}
            className="bg-white text-gray-900 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg text-lg"
          >
            Começar Gratuitamente
          </button>
          <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-4 px-8 rounded-lg transition-all duration-200 text-lg">
            Agendar Demo Técnica
          </button>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm opacity-75">
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            API gratuita até 1000 requisições
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            Implementação em 5 minutos
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            Suporte técnico dedicado
          </div>
        </div>
      </div>
    </section>
  )
}

// Componente Footer
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              OmnIA
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Plataforma de orquestração inteligente que conecta e coordena as melhores IAs do mercado.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                <span className="text-sm">𝕏</span>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                <span className="text-sm">in</span>
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                <span className="text-sm">gh</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Plataforma</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Documentação</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SDKs</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Recursos</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Guias</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Exemplos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog Técnico</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pesquisa</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Empresa</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Sobre</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 OmnIA. Todos os direitos reservados.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0 text-sm text-gray-400">
            <span>SOC 2 Compliant</span>
            <span>•</span>
            <span>99.9% Uptime SLA</span>
            <span>•</span>
            <span>GDPR Ready</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Componente Principal App
function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  const navigateToPrompt = () => {
    setCurrentPage('prompt')
  }

  const navigateToLanding = () => {
    setCurrentPage('landing')
  }

  if (currentPage === 'prompt') {
    return <PromptPage onBack={navigateToLanding} />
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigateToPrompt={navigateToPrompt} />
      <main>
        <HeroSection onNavigateToPrompt={navigateToPrompt} />
        <PlatformSection />
        <LiveDemoSection />
        <ArchitectureSection />
        <IntegrationsSection />
        <CTASection onNavigateToPrompt={navigateToPrompt} />
      </main>
      <Footer />
    </div>
  )
}

export default App
