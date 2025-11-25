const express = require('express');
const router = express.Router();
const pool = require('../db');

// Rota para listar todos os pedidos (exemplo)
router.get('/', async (req, res) => {
    try {
        // Query ajustada para juntar (JOIN) com a tabela de restaurantes e pegar o nome
        const query = `
            SELECT p.*, r.nome as restauranteNome 
            FROM Pedidos p
            JOIN Restaurantes r ON p.restaurante_id = r.id
            ORDER BY p.data_pedido DESC`;
        const [pedidos] = await pool.query(query);
        res.json(pedidos);
    } catch (error) {
        console.error('Erro ao buscar pedidos:', error);
        res.status(500).json({ message: 'Erro interno do servidor' });
    }
});

// Rota para criar um novo pedido
router.post('/', async (req, res) => {
    const { items, restaurante_id, usuario_id, endereco_entrega } = req.body;

    if (!items || items.length === 0 || !restaurante_id || !usuario_id || !endereco_entrega) {
        return res.status(400).json({ message: 'Dados do pedido incompletos.' });
    }

    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        // 1. Obter a taxa de entrega do restaurante
        const [restauranteRows] = await connection.query('SELECT taxa_entrega FROM Restaurantes WHERE id = ?', [restaurante_id]);
        if (restauranteRows.length === 0) {
            throw new Error('Restaurante não encontrado.');
        }
        const taxa_entrega = restauranteRows[0].taxa_entrega;

        // 2. Calcular o valor total dos itens
        const valor_itens = items.reduce((acc, item) => acc + (parseFloat(item.preco) * item.quantity), 0);
        const valor_total = valor_itens + parseFloat(taxa_entrega);

        // 3. Inserir o pedido na tabela Pedidos
        const [pedidoResult] = await connection.query(
            'INSERT INTO Pedidos (usuario_id, restaurante_id, valor_total, taxa_entrega, endereco_entrega, status) VALUES (?, ?, ?, ?, ?, ?)',
            [usuario_id, restaurante_id, valor_total, taxa_entrega, endereco_entrega, 'AGUARDANDO']
        );
        const pedidoId = pedidoResult.insertId;

        // 4. Inserir cada item na tabela PedidoItens
        for (const item of items) {
            await connection.query(
                'INSERT INTO PedidoItens (pedido_id, lanche_id, quantidade, preco_unitario) VALUES (?, ?, ?, ?)',
                [pedidoId, item.id, item.quantity, item.preco]
            );
        }

        await connection.commit();
        res.status(201).json({ message: 'Pedido criado com sucesso!', pedidoId: pedidoId });
    } catch (error) {
        await connection.rollback();
        console.error('Erro ao criar pedido:', error);
        res.status(500).json({ message: 'Erro interno do servidor ao criar pedido.' });
    } finally {
        connection.release();
    }
});

module.exports = router;