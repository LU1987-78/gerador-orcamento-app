# 🚀 Guia de Uso e Desenvolvimento do Gerador de Orçamento no VS Code

Este documento detalha como você pode utilizar, desenvolver e personalizar o aplicativo **Gerador de Orçamento** usando o Visual Studio Code (VS Code).

## 📁 Estrutura do Projeto

O projeto foi organizado para facilitar a manutenção e o desenvolvimento. A estrutura é a seguinte:

```
gerador-orcamento/
├── index.html          # Página principal do aplicativo (HTML)
├── css/
│   └── styles.css      # Estilos CSS customizados para o aplicativo
├── js/
│   └── app.js          # Lógica JavaScript do aplicativo
├── assets/             # Diretório para recursos como imagens (atualmente vazio)
├── package.json        # Arquivo de configuração do Node.js e scripts
├── README.md           # Documentação geral do projeto
├── .gitignore          # Arquivo para ignorar arquivos e diretórios no Git
└── INSTRUCOES_VSCODE.md # Este guia
```

## 🛠️ Pré-requisitos

Para trabalhar com este projeto, você precisará ter instalado:

1.  **Node.js**: Essencial para gerenciar as dependências e executar os scripts de desenvolvimento. Baixe e instale a versão LTS em [nodejs.org](https://nodejs.org/).
2.  **Visual Studio Code (VS Code)**: Um editor de código leve e poderoso. Baixe em [code.visualstudio.com](https://code.visualstudio.com/).
3.  **Navegador Web Moderno**: Chrome, Firefox, Edge ou Safari para visualizar o aplicativo.

## 💻 Como Abrir e Configurar o Projeto no VS Code

1.  **Baixe o Projeto**: Se você recebeu o projeto como um arquivo ZIP, descompacte-o em uma pasta de sua preferência.
2.  **Abra o VS Code**: Inicie o Visual Studio Code.
3.  **Abra a Pasta do Projeto**: No VS Code, vá em `File > Open Folder...` (ou `Arquivo > Abrir Pasta...`) e selecione a pasta `gerador-orcamento`.

## Instalação de Dependências

O projeto utiliza algumas dependências de desenvolvimento (como `http-server` e `live-server`) para facilitar a execução local. Para instalá-las:

1.  **Abra o Terminal Integrado**: No VS Code, vá em `Terminal > New Terminal` (ou `Terminal > Novo Terminal`).
2.  **Execute o Comando**: No terminal, digite o seguinte comando e pressione Enter:

    ```bash
    npm install
    ```
    Este comando lerá o arquivo `package.json` e instalará todas as dependências listadas.

## ▶️ Executando o Aplicativo

Após a instalação das dependências, você pode iniciar o aplicativo de duas maneiras:

### Opção 1: Servidor de Desenvolvimento com Live Reload (Recomendado para Desenvolvimento)

Este comando inicia um servidor local e abre o aplicativo no seu navegador, recarregando automaticamente a página a cada alteração nos arquivos.

1.  **Abra o Terminal Integrado** no VS Code.
2.  **Execute o Comando**: 

    ```bash
    npm run dev
    ```

    O aplicativo será aberto automaticamente no seu navegador, geralmente em `http://localhost:3000`.

### Opção 2: Servidor HTTP Simples

Este comando inicia um servidor local, mas não recarrega a página automaticamente.

1.  **Abra o Terminal Integrado** no VS Code.
2.  **Execute o Comando**: 

    ```bash
    npm start
    ```

    Você precisará abrir manualmente `http://localhost:3000` no seu navegador e recarregar a página após cada alteração.

## 👨‍💻 Desenvolvimento e Personalização

### `index.html` (Estrutura e Conteúdo)

Este é o arquivo principal do seu aplicativo. Aqui você pode:

-   **Modificar o Layout**: Alterar a estrutura HTML, adicionar novas seções ou reorganizar os elementos.
-   **Adicionar Campos**: Incluir novos campos no formulário de orçamento.
-   **Integrar Bibliotecas**: Adicionar links para outras bibliotecas CSS ou JavaScript (certifique-se de que os caminhos estejam corretos).

### `css/styles.css` (Estilos Visuais)

Este arquivo contém todos os estilos customizados que dão a aparência moderna ao aplicativo. Você pode:

-   **Alterar Cores**: Modificar as variáveis CSS definidas no `:root` para mudar o esquema de cores global.
-   **Ajustar Componentes**: Personalizar o estilo de botões, cards, inputs, etc.
-   **Adicionar Animações**: Criar novas animações ou ajustar as existentes.

### `js/app.js` (Lógica do Aplicativo)

Este é o coração do aplicativo, onde toda a lógica de negócio está implementada. Aqui você pode:

-   **Modificar Cálculos**: Ajustar como o valor final e o desconto são calculados.
-   **Adicionar Validações**: Implementar novas regras de validação para os campos do formulário.
-   **Expandir Funcionalidades**: Adicionar novas funcionalidades, como salvar orçamentos em uma lista, integrar com APIs externas, etc.
-   **Lógica de Geração de PDF**: A função `gerarPDF()` é responsável por criar o documento PDF. Você pode personalizar o layout do PDF, adicionar mais informações ou alterar a formatação.

## 💡 Dicas para o VS Code

-   **Extensões Úteis**: Considere instalar extensões como `Live Server` (se não usar `npm run dev`), `Prettier` (para formatação de código) e `ESLint` (para análise de código JavaScript).
-   **Atalhos de Teclado**: Familiarize-se com os atalhos do VS Code para aumentar sua produtividade.
-   **Depuração**: O VS Code possui um excelente depurador integrado para JavaScript. Você pode definir *breakpoints* no `app.js` para entender o fluxo do código.

## ⏭️ Próximos Passos (Melhorias Sugeridas)

-   **Persistência de Dados**: Atualmente, o rascunho é salvo no `localStorage`. Para orçamentos finalizados, você pode considerar integrar um backend simples (com Node.js e Express, por exemplo) e um banco de dados (como SQLite ou MongoDB) para armazenar os orçamentos de forma mais robusta.
-   **Autenticação**: Adicionar um sistema de login para usuários.
-   **Impressão**: Além do PDF, oferecer uma opção de impressão direta.
-   **Compartilhamento**: Funcionalidade para compartilhar o orçamento por e-mail diretamente do aplicativo.
-   **Testes Automatizados**: Implementar testes unitários e de integração para garantir a estabilidade do aplicativo.

Com este guia, você tem todas as informações necessárias para começar a usar e aprimorar seu Gerador de Orçamento no VS Code. Sinta-se à vontade para explorar e personalizar o código conforme suas necessidades!

---

**Desenvolvido por Manus AI**
