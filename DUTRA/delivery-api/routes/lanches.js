const express = require('express');
const router = express.Router();
const pool = require('../db');

// Rota para buscar um lanche específico (útil para detalhes ou adicionar ao carrinho)
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [lanche] = await pool.query('SELECT id, restaurante_id, nome, descricao, preco, url_imagem FROM Lanches WHERE id = ? AND disponivel = TRUE', [id]);

        if (lanche.length === 0) {
            return res.status(404).json({ message: 'Lanche não encontrado' });
        }

        res.json(lanche[0]);
    } catch (error) {
        console.error(`Erro ao buscar lanche ${id}:`, error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

module.exports = router;
