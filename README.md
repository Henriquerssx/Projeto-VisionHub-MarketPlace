# 📸 VisionHub Marketplace

> **Projeto Acadêmico - Técnico em Informática (Senac)**
>
> Uma aplicação web Full Stack de marketplace focada em equipamentos audiovisuais, desenvolvida para demonstrar competências em desenvolvimento web, lógica de programação e banco de dados.

![Badge Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Badge Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)
![Badge SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)
![Badge HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Badge CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

---

## 📖 Sobre o Projeto

O **VisionHub** é um sistema de e-commerce desenvolvido como parte dos requisitos avaliativos do Ensino Médio Técnico em Informática do **Senac**. O objetivo foi criar uma solução funcional que integrasse um Front-end responsivo a um Back-end robusto, gerenciando persistência de dados e autenticação de usuários.

O projeto simula um ambiente de compra e venda de câmeras, lentes e acessórios, permitindo que usuários naveguem por produtos, adicionem itens ao carrinho e simulem compras.

##  Tecnologias Utilizadas

O projeto foi construído utilizando uma arquitetura MVC simplificada:

* **Back-end:**
    * **Node.js**: Ambiente de execução JavaScript no servidor.
    * **Express**: Framework para gerenciamento de rotas e requisições HTTP.
    * **SQLite3**: Banco de dados relacional leve (baseado em arquivo) para persistência de usuários e produtos.
* **Front-end:**
    * **HTML & CSS**: Estruturação semântica e estilização customizada (sem uso de frameworks pesados de UI).
    * **JavaScript (Vanilla)**: Manipulação do DOM e lógica de consumo de API (fetch) no lado do cliente.

##  Funcionalidades

*  **Catálogo de Produtos:** Visualização dinâmica de produtos carregados do banco de dados.
*  **Autenticação:** Sistema de Cadastro e Login de usuários.
*  **Carrinho de Compras:** Adição e gerenciamento de itens selecionados.
*  **Páginas Estáticas e Dinâmicas:** Navegação fluida entre Home, Destaques, Compras e Detalhes do Produto.
*  **Persistência de Dados:** Script de inicialização (`seed.js`) para popular o banco de dados automaticamente.

## Estrutura do Projeto

```text
projeto-visionhub-marketplace/
│
├── node_modules/      # Dependências do projeto
├── public/            # Arquivos estáticos (Front-end)
│   ├── assets/        # Imagens e ícones
│   ├── styles/        # Arquivos CSS
│   ├── *.html         # Páginas do site
│   └── auth.js        # Lógica de autenticação no front
│
├── visionhub.db       # Arquivo do Banco de Dados SQLite
├── server.js          # Ponto de entrada da aplicação (Back-end)
├── seed.js            # Script para popular o banco de dados
├── package.json       # Configurações e dependências npm
└── README.md          # Documentação do projeto

### Passo a Passo

  **Instale as dependências**
    Este comando irá baixar todas as bibliotecas necessárias (Express, SQLite3, etc.) listadas no `package.json`:
    ```bash
    npm install
    ```

 **Configure o Banco de Dados**
    Execute o script de inicialização para criar o arquivo `visionhub.db` e inserir os dados iniciais (tabelas e produtos):
    ```bash
    node seed.js
    ```

 **Inicie o Servidor**
    Agora, rode a aplicação:
    ```bash
    node server.js
    ```

 **Acesse no Navegador**
    Abra o seu navegador preferido e digite o endereço:
    `http://localhost:3000`

---
