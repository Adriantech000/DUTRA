const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const pool = require('./db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors()); // Habilita o CORS para todas as origens

// Servir arquivos estáticos (para as imagens dos logos)
app.use('/images', express.static('public/images'));

// Rotas
app.get('/', (req, res) => {
    res.send('API de Entregas em Node.js e MySQL está rodando!');
});

// Endpoint de teste de conexão com o banco de dados
app.get('/test-db', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT 1 + 1 AS solution');
        res.json({
            message: 'Conexão com o banco de dados bem-sucedida!',
            result: rows[0].solution
        });
    } catch (error) {
        console.error('Erro ao conectar com o banco de dados:', error);
        res.status(500).json({
            message: 'Erro ao conectar com o banco de dados',
            error: error.message
        });
    }
});

// Endpoint para depurar o conteúdo da tabela Restaurantes
app.get('/debug-restaurantes', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM Restaurantes');
        res.json({
            message: `Encontrados ${rows.length} registros na tabela 'Restaurantes'.`,
            data: rows
        });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar dados da tabela Restaurantes', error: error.message });
    }
});

// Importar rotas
const restauranteRoutes = require('./routes/restaurantes');
const lancheRoutes = require('./routes/lanches');
const pedidoRoutes = require('./routes/pedidos');

app.use('/api/restaurantes', restauranteRoutes);
app.use('/api/lanches', lancheRoutes);
app.use('/api/pedidos', pedidoRoutes);

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
