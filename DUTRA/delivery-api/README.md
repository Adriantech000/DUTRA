# API de Entregas (Node.js + Express + MySQL)

Esta é a API de backend para o seu aplicativo de entregas, desenvolvida em Node.js com o framework Express e utilizando o `mysql2` com `Pool` para gerenciamento de conexões eficientes.

## Estrutura do Projeto

\`\`\`
delivery-api/
├── node_modules/
├── routes/
│   ├── lanches.js          # Rotas para Lanches/Produtos
│   ├── pedidos.js          # Rotas para Pedidos (Criação, Listagem, Detalhes)
│   └── restaurantes.js     # Rotas para Restaurantes (Listagem, Detalhes)
├── .env                    # Variáveis de ambiente (Configuração do DB)
├── db.js                   # Configuração da Pool de Conexões com o MySQL
├── package.json            # Dependências e scripts
├── server.js               # Arquivo principal da API
└── README.md               # Este arquivo
\`\`\`

## Configuração e Execução

### 1. Banco de Dados

O script SQL completo para criação do banco de dados e inserção de dados de exemplo (seed) está no arquivo \`delivery_app_schema.sql\` na raiz do projeto.

**Passos para Configuração do Banco de Dados:**

1.  **Instale o MySQL Server** (se ainda não tiver).
2.  **Execute o script SQL:**
    \`\`\`bash
    mysql -u root < delivery_app_schema.sql
    \`\`\`
3.  **Crie o Usuário da API:** A API está configurada para usar um usuário dedicado. Execute o seguinte comando no seu cliente MySQL (substitua \`delivery_password\` pela sua senha, se desejar):
    \`\`\`sql
    CREATE USER 'delivery_user'@'localhost' IDENTIFIED BY 'delivery_password';
    GRANT ALL PRIVILEGES ON delivery_app.* TO 'delivery_user'@'localhost';
    FLUSH PRIVILEGES;
    \`\`\`

### 2. Configuração da API

1.  **Variáveis de Ambiente:** O arquivo \`.env\` contém as configurações de conexão com o banco de dados. Certifique-se de que os valores correspondem à sua configuração local (especialmente se você alterou a senha do usuário \`delivery_user\`).

    \`\`\`dotenv
    # Configurações do Banco de Dados
    DB_HOST=localhost
    DB_USER=delivery_user
    DB_PASSWORD=delivery_password
    DB_DATABASE=delivery_app
    DB_PORT=3306
    \`\`\`

2.  **Instalar Dependências:**
    \`\`\`bash
    cd delivery-api
    npm install
    \`\`\`

3.  **Executar a API:**
    \`\`\`bash
    npm start
    # O servidor estará rodando em http://localhost:3000
    \`\`\`

## Endpoints da API

| Funcionalidade | Método | Endpoint | Descrição |
| :--- | :--- | :--- | :--- |
| **Restaurantes** | \`GET\` | \`/api/restaurantes\` | Lista todos os restaurantes ativos. |
| **Detalhe Restaurante** | \`GET\` | \`/api/restaurantes/:id\` | Retorna detalhes do restaurante e seu menu (lanches agrupados por categoria). |
| **Detalhe Lanche** | \`GET\` | \`/api/lanches/:id\` | Retorna detalhes de um lanche específico. |
| **Meus Pedidos** | \`GET\` | \`/api/pedidos/usuario/:usuario_id\` | Lista todos os pedidos de um usuário (para a tela "Meus Pedidos"). |
| **Detalhe Pedido** | \`GET\` | \`/api/pedidos/:id\` | Retorna os detalhes completos de um pedido, incluindo itens. |
| **Criar Pedido (Checkout)** | \`POST\` | \`/api/pedidos\` | Cria um novo pedido. Requer \`usuario_id\`, \`restaurante_id\`, \`itens\` (array de \`{lanche_id, quantidade, observacoes}\`) e \`endereco_entrega\` no corpo da requisição. |

## Próximos Passos (Integração Mobile)

Para integrar suas telas existentes à API:

1.  **Substitua os Dados Mockados:** Nas telas \`Home\`, \`RestaurantDetail\`, \`Cart\` e \`OldOrders\`, substitua as chamadas de dados estáticos pelas requisições HTTP para os endpoints correspondentes da API.
2.  **Exemplo de Requisição (Home):**
    \`\`\`javascript
    // Exemplo de como buscar a lista de restaurantes
    fetch('http://SEU_IP_DA_API:3000/api/restaurantes')
      .then(response => response.json())
      .then(data => {
        // Atualize o estado do componente com 'data'
      })
      .catch(error => console.error('Erro ao buscar restaurantes:', error));
    \`\`\`
3.  **Checkout:** Na tela \`Cart\`, implemente a lógica para enviar os dados do pedido (itens, ID do usuário, ID do restaurante e endereço) para o endpoint \`POST /api/pedidos\`.
4.  **Meus Pedidos:** Na tela \`OldOrders\`, use o endpoint \`GET /api/pedidos/usuario/:usuario_id\` para listar os pedidos do usuário.
