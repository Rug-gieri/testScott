# IAssistente SEMEC - Protótipo ChatBot RAG

Este projeto é o protótipo da interface frontend para o **IAssistente SEMEC**, um assistente virtual inteligente desenvolvido para a Secretaria Municipal de Economia. O design foca em uma experiência de usuário (UX) premium, moderna e intuitiva.

## 🚀 Tecnologias Utilizadas

- **[Next.js 16](https://nextjs.org/)**: Framework React para renderização rápida e roteamento otimizado.
- **[TypeScript](https://www.typescriptlang.org/)**: Tipagem estática para maior segurança e manutenibilidade do código.
- **Vanilla CSS**: Sistema de design customizado para total controle estético, fugindo de padrões genéricos.
- **[Zod](https://zod.dev/)**: Validação de esquemas e formulários com feedback em tempo real.
- **[Lucide React](https://lucide.dev/)**: Biblioteca de ícones minimalistas e consistentes.
- **Google Fonts (Poppins)**: Tipografia moderna para uma leitura clara e estética profissional.

## ✨ Funcionalidades Configuradas

- **Modal de Aviso Inicial**: Informa automaticamente ao usuário sobre a fase de testes do projeto ao carregar a página.
- **Sistema de Login com Validação**:
  - Validação de e-mail e força de senha utilizando **Zod**.
  - Feedback visual de erros (mensagens em vermelho e bordas dinâmicas).
  - Opção de navegação para retornar à tela inicial.
- **Saudação Dinâmica**: O Scott cumprimenta o usuário com "Bom dia", "Boa tarde" ou "Boa noite" baseado no horário local.
- **Barra Lateral Interativa (Sidebar)**: Menu colapsável para otimização de espaço, com trilhas para novas conversas e suporte.
- **Placeholders de Desenvolvimento**: Telas informativas integradas para botões e funções que ainda serão configuradas.
- **Animações Premium**: Transições suaves e efeitos de "fade-in" para elementos da interface.

## 🛠️ Próximos Passos (Integração RAG)

A estrutura atual foi pensada para facilitar a integração com um pipeline de **RAG (Retrieval-Augmented Generation)**:

1.  **Conexão com LLM**: Integrar o input de chat com APIs (Gemini Pro, GPT-4) via `fetch` ou `Vercel AI SDK`.
2.  **Base de Conhecimento (Vector DB)**: Configurar um banco de dados vetorial  (PgVector) para armazenar os documentos da SEMEC traduzidos em embeddings.
3.  **Processamento de Contexto**: Implementar a lógica de busca semântica para que o Scott responda com base nos documentos oficiais da secretaria.
4.  **Streaming de Respostas**: Adicionar suporte a respostas em tempo real (efeito de digitação) para melhorar a percepção de interatividade.

## 🏁 Getting Started

Para rodar o projeto localmente:

```bash
# Instalar dependências
npm install

# Rodar o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

---

**Desenvolvido por [SEMEC](https://semec.portovelho.ro.gov.br/)**
