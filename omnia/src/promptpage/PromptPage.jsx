import React, { useState } from 'react'

// Componente da Página de Prompt
const PromptPage = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('desenvolvimento')
  const [selectedModel, setSelectedModel] = useState('gpt-4')
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true)

  const categories = [
    { 
      id: 'desenvolvimento', 
      name: 'Desenvolvimento', 
      icon: '💻',
      description: 'Código, debugging, arquitetura'
    },
    { 
      id: 'imagem', 
      name: 'Criação de Imagem', 
      icon: '🎨',
      description: 'Arte digital, logos, designs'
    },
    { 
      id: 'video', 
      name: 'Criação de Vídeo', 
      icon: '🎬',
      description: 'Roteiros, edição, motion'
    },
    { 
      id: 'texto', 
      name: 'Criação de Texto', 
      icon: '📝',
      description: 'Artigos, copy, conteúdo'
    },
    { 
      id: 'dados', 
      name: 'Análise de Dados', 
      icon: '📊',
      description: 'Analytics, insights, relatórios'
    },
    { 
      id: 'audio', 
      name: 'Processamento de Áudio', 
      icon: '🎵',
      description: 'Música, podcast, voiceover'
    },
    { 
      id: 'marketing', 
      name: 'Marketing', 
      icon: '📈',
      description: 'Campanhas, SEO, social media'
    },
    { 
      id: 'educacao', 
      name: 'Educação', 
      icon: '🎓',
      description: 'Cursos, tutoriais, explicações'
    }
  ]

  const models = {
    desenvolvimento: [
      { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', specialty: 'Código geral' },
      { id: 'claude-3', name: 'Claude 3', provider: 'Anthropic', specialty: 'Análise complexa' },
      { id: 'copilot', name: 'GitHub Copilot', provider: 'GitHub', specialty: 'Programação' },
      { id: 'codex', name: 'Codex', provider: 'OpenAI', specialty: 'Code generation' }
    ],
    imagem: [
      { id: 'dall-e-3', name: 'DALL-E 3', provider: 'OpenAI', specialty: 'Arte realista' },
      { id: 'midjourney', name: 'Midjourney', provider: 'Midjourney', specialty: 'Arte criativa' },
      { id: 'stable-diffusion', name: 'Stable Diffusion', provider: 'Stability AI', specialty: 'Open source' },
      { id: 'firefly', name: 'Firefly', provider: 'Adobe', specialty: 'Design comercial' }
    ],
    video: [
      { id: 'runway', name: 'Runway ML', provider: 'Runway', specialty: 'Video generation' },
      { id: 'pika', name: 'Pika Labs', provider: 'Pika', specialty: 'Animation' },
      { id: 'synthesia', name: 'Synthesia', provider: 'Synthesia', specialty: 'Avatar videos' },
      { id: 'luma', name: 'Luma AI', provider: 'Luma', specialty: '3D video' }
    ],
    texto: [
      { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', specialty: 'Escrita geral' },
      { id: 'claude-3', name: 'Claude 3', provider: 'Anthropic', specialty: 'Textos longos' },
      { id: 'gemini', name: 'Gemini Pro', provider: 'Google', specialty: 'Multilíngue' },
      { id: 'llama', name: 'Llama 2', provider: 'Meta', specialty: 'Open source' }
    ],
    dados: [
      { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', specialty: 'Análise geral' },
      { id: 'claude-3', name: 'Claude 3', provider: 'Anthropic', specialty: 'Dados complexos' },
      { id: 'codex', name: 'Codex', provider: 'OpenAI', specialty: 'SQL e Python' }
    ],
    audio: [
      { id: 'eleven-labs', name: 'ElevenLabs', provider: 'ElevenLabs', specialty: 'Voice cloning' },
      { id: 'murf', name: 'Murf AI', provider: 'Murf', specialty: 'Voiceover' },
      { id: 'whisper', name: 'Whisper', provider: 'OpenAI', specialty: 'Transcrição' }
    ],
    marketing: [
      { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', specialty: 'Copy geral' },
      { id: 'claude-3', name: 'Claude 3', provider: 'Anthropic', specialty: 'Estratégia' },
      { id: 'jasper', name: 'Jasper', provider: 'Jasper', specialty: 'Marketing copy' }
    ],
    educacao: [
      { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', specialty: 'Explicações' },
      { id: 'claude-3', name: 'Claude 3', provider: 'Anthropic', specialty: 'Ensino detalhado' },
      { id: 'gemini', name: 'Gemini Pro', provider: 'Google', specialty: 'Conteúdo educacional' }
    ]
  }

  const handleSendMessage = async () => {
    if (!inputText.trim()) return

    const newMessage = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newMessage])
    setInputText('')
    setIsLoading(true)

    // Simular resposta da IA
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: `Resposta simulada do ${models[selectedCategory].find(m => m.id === selectedModel)?.name} para: "${newMessage.text}"`,
        sender: 'ai',
        timestamp: new Date(),
        model: selectedModel
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Esquerda - Categorias */}
      <div className={`${isSidebarExpanded ? 'w-80' : 'w-20'} bg-white border-r border-gray-200 flex flex-col transition-all duration-300`}>
        {/* Header do Sidebar */}
        <div className={`${isSidebarExpanded ? 'p-6' : 'p-2'} border-b border-gray-200`}>
          {isSidebarExpanded ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">OmnIA Prompt</h2>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
                    className="text-gray-500 hover:text-gray-700 transition-colors p-1"
                    title="Minimizar sidebar"
                  >
                    ◀
                  </button>
                  <button 
                    onClick={onBack}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                    title="Voltar para homepage"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Selecione uma categoria para começar
              </p>
            </>
          ) : (
            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
                className="text-gray-500 hover:text-gray-700 transition-colors p-2 rounded-lg hover:bg-gray-100"
                title="Expandir sidebar"
              >
                ▶
              </button>
              <button 
                onClick={onBack}
                className="text-gray-500 hover:text-gray-700 transition-colors p-2 rounded-lg hover:bg-gray-100"
                title="Voltar para homepage"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Lista de Categorias */}
        <div className={`flex-1 overflow-y-auto ${isSidebarExpanded ? 'p-4' : 'p-2'}`}>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`w-full text-left ${isSidebarExpanded ? 'p-4' : 'p-3'} rounded-lg mb-2 transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-blue-50 border-2 border-blue-200 text-blue-900'
                  : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent text-gray-700'
              }`}
              title={isSidebarExpanded ? '' : category.name}
            >
              {isSidebarExpanded ? (
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{category.icon}</span>
                  <div>
                    <div className="font-semibold">{category.name}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {category.description}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex justify-center">
                  <span className="text-2xl">{category.icon}</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Área Principal */}
      <div className="flex-1 flex flex-col">
        {/* Header da Área Principal */}
        <div className="bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {categories.find(c => c.id === selectedCategory)?.name}
              </h1>
              <p className="text-gray-600">
                {categories.find(c => c.id === selectedCategory)?.description}
              </p>
            </div>
            
            
          </div>
        </div>

        {/* Área de Chat */}
        <div className="flex-1 flex flex-col">
          {/* Mensagens */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">
                  {categories.find(c => c.id === selectedCategory)?.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Pronto para começar!
                </h3>
                <p className="text-gray-600">
                  Digite sua pergunta ou prompt abaixo para começar a conversar com a IA.
                </p>
              </div>
            ) : (
              messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-3xl rounded-lg p-4 ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-900'
                  }`}>
                    <div className="whitespace-pre-wrap">{message.text}</div>
                    {message.sender === 'ai' && (
                      <div className="text-xs text-gray-500 mt-2">
                        {models[selectedCategory]?.find(m => m.id === message.model)?.name}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
            
            {/* Loading */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                    <span className="text-gray-600">Processando...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input de Mensagem */}
          <div className="border-t border-gray-200 p-6">
            <div className="flex space-x-4">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua mensagem ou prompt..."
                className="flex-1 resize-none border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="3"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isLoading}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Enviar
              </button>
            </div>
            <div className="mt-2 text-xs text-gray-500">
              Pressione Enter para enviar, Shift + Enter para nova linha
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PromptPage 