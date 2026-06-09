# 🎬 PrimeFlix

Uma aplicação web moderna para descobrir, explorar e gerenciar seus filmes e séries favoritos. Construída com **React** e otimizada para oferecer a melhor experiência do usuário.

## 🌟 Características

- ✨ Interface intuitiva e responsiva
- 🔍 Busca avançada de filmes e séries
- 📱 Design mobile-first
- ⚡ Carregamento rápido e otimizado
- 🎨 Tema visual moderno
- 🔔 Notificações em tempo real com Toast
- 🛣️ Navegação fluida com React Router

## 🛠️ Tecnologias Utilizadas

- **React** 19.2.6 - Biblioteca JavaScript para UI
- **React Router DOM** 7.15.1 - Roteamento de páginas
- **Axios** 1.17.0 - Cliente HTTP para requisições
- **React Toastify** 11.1.0 - Notificações elegantes
- **React Scripts** 5.0.1 - Build tools e desenvolvimento
- **Testing Library** - Testes automatizados

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 14 ou superior)
- **npm** ou **yarn**

## 🚀 Como Começar

### 1. Clone o repositório

```bash
git clone https://github.com/Lucianoneves/primeNeflix.git
cd meu-app
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
REACT_APP_API_URL=sua_url_da_api_aqui
```

### 4. Execute a aplicação

```bash
npm start
```

A aplicação abrirá automaticamente em `http://localhost:3000`

## 📖 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm build` | Cria a versão otimizada para produção |
| `npm test` | Executa os testes automatizados |
| `npm eject` | Expõe a configuração (não reversível) |

## 📁 Estrutura do Projeto

```
src/
├── components/       # Componentes reutilizáveis
├── pages/           # Páginas da aplicação
├── services/        # Serviços (API calls, etc)
├── App.js           # Componente principal
├── routes.js        # Configuração de rotas
└── index.css        # Estilos globais

public/
├── index.html       # Arquivo HTML principal
└── ...             # Assets estáticos
```

## 🔌 API Integration

A aplicação utiliza **Axios** para comunicação com APIs. Os serviços estão organizados em `src/services/` para melhor manutenibilidade.

Exemplo de uso:

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
});

export default api;
```

## 🧪 Testes

Execute os testes automatizados:

```bash
npm test
```

Os testes são implementados com **React Testing Library** e **Jest** para garantir qualidade do código.

## 🌐 Deployment

Para fazer deploy da aplicação:

1. Execute o build:
   ```bash
   npm build
   ```

2. A pasta `build/` contém os arquivos prontos para produção

3. Deploy em plataformas como:
   - **Vercel**: `vercel --prod`
   - **Netlify**: Arraste a pasta `build/` 
   - **GitHub Pages**: Configure em Settings > Pages

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Faça um **Fork** do projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um **Pull Request**

## 📧 Contato

Para dúvidas ou sugestões, abra uma **Issue** no repositório.

---

**PrimeFlix** © 2024. Desenvolvido com ❤️ por [Lucianoneves](https://github.com/Lucianoneves)
