const express = require('express');
const router = express.Router();
const pool = require('../db');

// Rota para listar todos os restaurantes
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT id, nome, descricao, url_logo, taxa_entrega, tempo_medio_entrega_min, tempo_medio_entrega_max FROM Restaurantes');
        res.json(rows);
    } catch (error) {
        console.error('Erro ao buscar restaurantes:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// Rota para buscar detalhes de um restaurante específico
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [restaurante] = await pool.query('SELECT id, nome, descricao, endereco, cidade, estado, cep, url_logo, taxa_entrega, tempo_medio_entrega_min, tempo_medio_entrega_max FROM Restaurantes WHERE id = ?', [id]);

        if (restaurante.length === 0) {
            return res.status(404).json({ message: 'Restaurante não encontrado' });
        }

        // Buscar categorias e lanches do restaurante
        const [categorias] = await pool.query('SELECT id, nome FROM Categorias WHERE restaurante_id = ?', [id]);
        
        const lanchesPorCategoria = {};
        for (const categoria of categorias) {
            const [lanches] = await pool.query('SELECT id, nome, descricao, preco, url_imagem FROM Lanches WHERE categoria_id = ? AND disponivel = TRUE', [categoria.id]);
            lanchesPorCategoria[categoria.nome] = lanches;
        }

        res.json({
            ...restaurante[0],
            menu: lanchesPorCategoria
        });

    } catch (error) {
        console.error(`Erro ao buscar restaurante ${id}:`, error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

module.exports = router;
