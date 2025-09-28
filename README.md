# 📊 Gerador de Orçamento

Um aplicativo web moderno e profissional para geração de orçamentos em PDF, desenvolvido com HTML5, CSS3, JavaScript e Bootstrap.

## ✨ Funcionalidades

- **Interface Moderna**: Design responsivo com Bootstrap 5 e animações CSS
- **Formulário Intuitivo**: Campos organizados para fácil preenchimento
- **Cálculo Automático**: Aplicação de descontos e cálculo do valor final
- **Geração de PDF**: Exportação profissional em PDF usando jsPDF
- **Validação em Tempo Real**: Feedback visual para campos obrigatórios
- **Auto-save**: Salvamento automático de rascunhos no localStorage
- **Responsivo**: Funciona perfeitamente em desktop e mobile

## 🚀 Como Usar

### Pré-requisitos

- Node.js (versão 14 ou superior)
- Navegador web moderno

### Instalação

1. Clone ou baixe o projeto
2. Navegue até a pasta do projeto
3. Instale as dependências de desenvolvimento:

```bash
npm install
```

### Executando o Aplicativo

#### Opção 1: Servidor de Desenvolvimento (Recomendado)
```bash
npm run dev
```

#### Opção 2: Servidor HTTP Simples
```bash
npm start
```

O aplicativo será aberto automaticamente no navegador em `http://localhost:3000`

### Usando o Aplicativo

1. **Preencha os dados do cliente**:
   - Nome do cliente (obrigatório)
   - Email (opcional)

2. **Descreva o serviço**:
   - Descrição detalhada do serviço a ser prestado

3. **Informe os valores**:
   - Valor do serviço
   - Desconto (opcional, em percentual)
   - Validade do orçamento (padrão: 30 dias)

4. **Gere o orçamento**:
   - Clique em "Gerar Orçamento"
   - Visualize o resultado na tela
   - Baixe o PDF clicando em "Baixar PDF"

## 📁 Estrutura do Projeto

```
gerador-orcamento/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos customizados
├── js/
│   └── app.js          # Lógica do aplicativo
├── assets/             # Recursos (imagens, etc.)
├── package.json        # Configurações do projeto
└── README.md          # Documentação
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos modernos com animações
- **JavaScript ES6+**: Lógica do aplicativo
- **Bootstrap 5**: Framework CSS responsivo
- **Font Awesome**: Ícones profissionais
- **jsPDF**: Geração de arquivos PDF
- **LocalStorage**: Persistência de dados local

## 🎨 Características do Design

- **Gradiente de fundo**: Visual moderno e atrativo
- **Cards com sombras**: Elementos com profundidade
- **Animações suaves**: Transições e efeitos hover
- **Tipografia clara**: Legibilidade otimizada
- **Cores consistentes**: Paleta profissional
- **Responsividade**: Adaptação a diferentes telas

## 📱 Compatibilidade

- ✅ Chrome (versão 80+)
- ✅ Firefox (versão 75+)
- ✅ Safari (versão 13+)
- ✅ Edge (versão 80+)
- ✅ Dispositivos móveis (iOS/Android)

## 🔧 Personalização

### Modificando Cores
Edite as variáveis CSS em `css/styles.css`:

```css
:root {
  --primary-color: #0d6efd;
  --success-color: #198754;
  --gradient-bg: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adicionando Campos
1. Adicione o campo no HTML (`index.html`)
2. Inclua a lógica no JavaScript (`js/app.js`)
3. Atualize a geração do PDF se necessário

### Modificando Layout
O layout utiliza Bootstrap 5. Consulte a [documentação oficial](https://getbootstrap.com/docs/5.3/) para personalizações.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abrir um Pull Request

## 📞 Suporte

Se você encontrar algum problema ou tiver sugestões, abra uma [issue](https://github.com/usuario/gerador-orcamento/issues) no GitHub.

---

**Desenvolvido com ❤️ usando tecnologias web modernas**
