# IAssistente SEMEC (Scott)

Interface frontend desenvolvida para o assistente virtual da Secretaria Municipal de Economia (SEMEC), focada em oferecer um atendimento inteligente, rápido e com experiência de usuário (UX) moderna.

## 🚀 Tecnologias
- **[Next.js 16](https://nextjs.org/) & [TypeScript](https://www.typescriptlang.org/)**: Framework React moderno e código seguro.
- **Vanilla CSS**: Design do zero, 100% customizado e responsivo.
- **[React Markdown](https://github.com/remarkjs/react-markdown)**: Renderização nativa com suporte a formatação avançada (negrito, listas, código).
- **[Zod](https://zod.dev/) & [Lucide React](https://lucide.dev/)**: Validações de formulário e iconografia minimalista.

## ✨ Principais Funcionalidades
- **Chat Interativo**: Tela pronta para sanar dúvidas instantâneas sobre ITBI, Nota Fiscal ou Imunidade.
- **Integração com Backend de IA**: Conectado à rota `/api/v1/chat` que processa o RAG da SEMEC. O sistema se comunica recebendo arquivos JSON com a formatação Markdown que é renderizada na tela pelo front.
- **Design Adaptativo**: Telas modais, barra lateral expansível e responsividade total em Desktop e Mobile.

## 🛠️ Como Rodar Localmente

```bash
# 1. Instalar as dependências
npm install

# 2. Rodar o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.

---
**Desenvolvido por [SEMEC - Porto Velho, RO](https://semec.portovelho.ro.gov.br/)**
