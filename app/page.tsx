"use client";

import React, { useState } from 'react';
import {
  X,
  Menu,
  Plus,
  ThumbsUp,
  HelpCircle,
  Send,
  User
} from 'lucide-react';
import Image from 'next/image';
import { z } from 'zod';
import ReactMarkdown from 'react-markdown';

type ViewState = 'home' | 'login' | 'dev' | 'splash';

const loginSchema = z.object({
  email: z.string().email("E-mail inválido").min(1, "E-mail é obrigatório"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
});

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewState>('splash');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);
  const [inputValue, setInputValue] = useState('');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [formErrors, setFormErrors] = useState<{ email?: string; password?: string }>({});

  // Chat state
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant', content: string }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const chatEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const showDevScreen = () => setCurrentView('dev');
  const showLoginScreen = () => setCurrentView('login');
  const showHomeScreen = () => setCurrentView('home');

  const suggestedActions = [
    "Imposto ITBI",
    "Como gerar NF",
    "Requerimento Imunidade"
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Bom dia";
    if (hour >= 12 && hour < 18) return "Boa tarde";
    return "Boa noite";
  };

  // Render Splash Modal (Test phase notice)
  if (currentView === 'splash') {
    return (
      <div className="overlay-screen">
        <header className="auth-header">
          <Image
            src="/imagem_icon-removebg-preview.png"
            alt="Secretaria de Economia"
            width={180}
            height={180}
            style={{ objectFit: 'contain' }}
          />
          <h3>Secretaria de Economia</h3>
        </header>

        <div className="auth-card" style={{ maxWidth: '500px' }}>
          <div style={{ position: 'relative', width: 80, height: 80, marginBottom: '1.5rem' }}>
            <Image
              src="/scott_complet.png"
              alt="SEMEC Logo"
              fill
              style={{ objectFit: 'contain' }}
            />
          </div>
          <h2 className="auth-title" style={{ marginBottom: '1rem' }}>Aviso de Testes</h2>
          <p style={{ color: '#aaa', fontSize: '1.1rem', marginBottom: '2rem', lineHeight: '1.6' }}>
            Olá! Este projeto está atualmente em <strong>fase de testes</strong>. Algumas funcionalidades podem estar limitadas ou em desenvolvimento.
          </p>
          <button className="back-btn" onClick={showHomeScreen} style={{ marginTop: 0 }}>
            Entendi, prosseguir
          </button>
        </div>

        <div className="page-footer-text" style={{ position: 'fixed', bottom: '2rem', left: 0, right: 0, margin: 'auto' }}>
          Developed by <a href="https://semec.portovelho.ro.gov.br/" target="_blank" rel="noopener noreferrer"><strong>SEMEC</strong></a>
        </div>
      </div>
    );
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const result = loginSchema.safeParse(loginForm);
    if (result.success) {
      setFormErrors({});
      showHomeScreen();
    } else {
      const errors: any = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message;
        }
      });
      setFormErrors(errors);
    }
  };

  const MIN_LOADING_MS = 2500; // Minimum time the typing indicator is shown

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage = { role: 'user' as const, content: text };
    const updatedMessages = [...messages, userMessage];
    setInputValue('');
    setIsSending(true); // Trigger 'sending' animation on user bubble

    // Small delay so the 'sending' animation is visible before messages updates
    await new Promise(r => setTimeout(r, 300));
    setMessages(updatedMessages);
    setIsSending(false);
    setIsLoading(true); // Show typing indicator

    const loadingStartTime = Date.now();

    try {
      // Conecta com a rota da API V1 e envia o formato esperado ({ ask: text })
      const response = await fetch('http://10.102.3.57:3000/api/v1/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ask: text }),
      });

      if (!response.ok) {
        let errData;
        try {
          errData = await response.json();
        } catch (e) {
          errData = { error: 'Erro de conexão com o servidor' };
        }
        throw new Error(errData.error || errData.detail || 'Falha ao enviar mensagem');
      }

      let assistantContent = '';
      const contentType = response.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        const data = await response.json();
        // Extrai a resposta da chave `resposta` retornada pela API
        assistantContent = data.resposta || data.answer || data.response || JSON.stringify(data);
      } else {
        const reader = response.body?.getReader();
        const textDecoder = new TextDecoder();
        let allChunks = '';

        // Read all stream chunks
        while (reader) {
          const { done, value } = await reader.read();
          if (done) break;
          allChunks += textDecoder.decode(value);
        }
        assistantContent = allChunks;
      }

      // Guarantee that the typing indicator shows for at least MIN_LOADING_MS
      const elapsed = Date.now() - loadingStartTime;
      if (elapsed < MIN_LOADING_MS) {
        await new Promise(r => setTimeout(r, MIN_LOADING_MS - elapsed));
      }

      setIsLoading(false);

      if (!assistantContent) {
        assistantContent = "Nenhuma resposta recebida.";
      }

      // Simulate character-by-character streaming for visual effect
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
      setIsStreaming(true);
      const words = assistantContent.split(' ');
      let displayed = '';
      for (const word of words) {
        displayed += (displayed ? ' ' : '') + word;
        setMessages(prev => {
          const newMsgs = [...prev];
          newMsgs[newMsgs.length - 1].content = displayed;
          return newMsgs;
        });
        await new Promise(r => setTimeout(r, 25));
      }
      setIsStreaming(false);
    } catch (error) {
      const elapsed = Date.now() - loadingStartTime;
      if (elapsed < MIN_LOADING_MS) {
        await new Promise(r => setTimeout(r, MIN_LOADING_MS - elapsed));
      }
      setIsLoading(false);
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Desculpe, ocorreu um erro ao processar sua solicitação.' }]);
    }
  };

  const handleActionClick = (action: string) => {
    handleSendMessage(action);
  };

  const handleLoginFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // Render Login View
  if (currentView === 'login') {
    return (
      <div className="overlay-screen">
        <header className="auth-header">
          <Image
            src="/scott_complet.png"
            alt="Secretaria de Economia"
            width={300}
            height={80}
            style={{ objectFit: 'contain' }}
          />
        </header>

        <form className="auth-card" onSubmit={handleLogin}>
          <h2 className="auth-title">Acesso ChatBot</h2>

          <div className="form-group">
            <label>Login</label>
            <input
              type="text"
              name="email"
              className={`form-input ${formErrors.email ? 'error' : ''}`}
              placeholder="user@mail.com"
              value={loginForm.email}
              onChange={handleLoginFormChange}
            />
            {formErrors.email && <span className="error-msg">{formErrors.email}</span>}
          </div>

          <div className="form-group">
            <label>Senha</label>
            <input
              type="password"
              name="password"
              className={`form-input ${formErrors.password ? 'error' : ''}`}
              placeholder="**********"
              value={loginForm.password}
              onChange={handleLoginFormChange}
            />
            {formErrors.password && <span className="error-msg">{formErrors.password}</span>}
          </div>

          <span className="forgot-password">esqueci minha senha</span>

          <button type="submit" className="back-btn">
            Entrar
          </button>

          <button type="button" className="secondary-btn" onClick={showHomeScreen}>
            Voltar para a tela inicial
          </button>
        </form>

        <div className="page-footer-text" style={{ position: 'fixed', bottom: '2rem', left: 0, right: 0, margin: 'auto' }}>
          Developed by <a href="https://semec.portovelho.ro.gov.br/" target="_blank" rel="noopener noreferrer"><strong>SEMEC</strong></a>
        </div>
      </div>
    );
  }

  // Render Development View
  if (currentView === 'dev') {
    return (
      <div className="overlay-screen">
        <header className="auth-header">
          <Image
            src="/imagem_icon-removebg-preview.png"
            alt="Secretaria de Economia"
            width={180}
            height={180}
            style={{ objectFit: 'contain' }}
          />
          <h3>Secretaria de Economia</h3>
        </header>

        <div className="auth-card">
          <div style={{ position: 'relative', width: 120, height: 120, marginBottom: '1rem' }}>
            <Image
              src="/scott_complet.png"
              alt="Scott logo"
              fill
              style={{ objectFit: 'contain' }}
            />
          </div>
          <h2 className="dev-text">Funcionalidade em desenvolvimento</h2>
        </div>

        <button className="back-btn" onClick={showHomeScreen}>
          Voltar a tela inicial
        </button>

        <div className="page-footer-text" style={{ position: 'fixed', bottom: '2rem', left: 0, right: 0, margin: 'auto' }}>
          Developed by <a href="https://semec.portovelho.ro.gov.br/" target="_blank" rel="noopener noreferrer"><strong>SEMEC</strong></a>
        </div>
      </div>
    );
  }

  // Render Main Layout (Home)
  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-nav">
          <button className="nav-item" onClick={toggleSidebar}>
            {isSidebarCollapsed ? <Menu size={20} /> : <X size={20} />}
            <span>{isSidebarCollapsed ? '' : 'Fechar menu'}</span>
          </button>

          <button className="nav-item" onClick={showDevScreen}>
            <Plus size={20} />
            <span>Nova Conversa</span>
          </button>
        </div>

        <div className="sidebar-footer">
          <button className="nav-item" onClick={showDevScreen}>
            <ThumbsUp size={20} />
            <span>Gostou? Avalie</span>
          </button>

          <button className="nav-item" onClick={showDevScreen}>
            <HelpCircle size={20} />
            <span>Dúvidas e sobre</span>
          </button>

          {!isSidebarCollapsed && (
            <div className="nav-item">
              <User size={20} />
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-left">
            {/* Note: I'm keeping the original header logo here but you could use scott_complet too */}
            <div style={{ width: 60, height: 60 }}>
              <a href="https://semec.portovelho.ro.gov.br/" target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '100%', height: '100%', position: 'relative' }}>
                <Image
                  src="/scott.svg"
                  alt="Scott Logo"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </a>
            </div>
            <h1 className="logo-text">IAssistente SEMEC</h1>
          </div>

          <button className="login-btn" onClick={showLoginScreen}>
            Login
          </button>
        </header>

        {/* Chat Area */}
        <div className="chat-container">
          <div className="chat-content-scroll">
            {messages.length === 0 ? (
              <div className="chat-input-wrapper initial-state">
                <h2 className="chat-greeting">
                  {getGreeting()}, no que o Scot pode te ajudar hoje?
                </h2>
                <div className="chat-input-box">
                  <textarea
                    placeholder="Qual sua dúvida sobre a SEMEC?"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(inputValue);
                      }
                    }}
                  />
                  <div className="chat-send-area">
                    <span className="model-info">modelo default 1.0</span>
                    <button className="send-btn" onClick={() => handleSendMessage(inputValue)}>
                      <Send size={18} />
                    </button>
                  </div>
                </div>

                <div className="suggested-actions">
                  {suggestedActions.map((action, index) => (
                    <button key={index} className="action-chip" onClick={() => handleActionClick(action)}>
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="messages-list">
                {messages.map((msg, index) => {
                  const isLastAssistant = isStreaming && index === messages.length - 1 && msg.role === 'assistant';
                  return (
                    <div key={index} className={`message-wrapper ${msg.role}`}>
                      <div className={`message-bubble${isLastAssistant ? ' streaming' : ''}`}>
                        <ReactMarkdown>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    </div>
                  );
                })}
                {isLoading && (
                  <div className="message-wrapper assistant">
                    <div className="message-bubble typing">
                      <span></span><span></span><span></span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
            )}
          </div>

          {messages.length > 0 && (
            <div className="chat-input-wrapper follow-up">
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '0.5rem', marginTop: '-0.5rem' }}>
                A IA pode cometer erros, verifique informações importantes.
              </div>
              <div className="chat-input-box compact">
                <textarea
                  placeholder="Pergunte algo mais..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(inputValue);
                    }
                  }}
                  rows={1}
                />
                <button className="send-btn" onClick={() => handleSendMessage(inputValue)}>
                  <Send size={18} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="page-footer-text">
          Developed by <a href="https://semec.portovelho.ro.gov.br/" target="_blank" rel="noopener noreferrer"><strong>SEMEC</strong></a>
        </div>

      </main>
    </div>
  );
}
