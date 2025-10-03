// routes/orders.js

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

/**
 * Rutas para la gestión de pedidos
 * Base URL: /api/orders
 */

// POST /api/orders - Crear nuevo pedido
router.post('/', orderController.createOrder);

// GET /api/orders - Obtener todos los pedidos
router.get('/', orderController.getAllOrders);

// GET /api/orders/:id - Obtener un pedido específico
router.get('/:id', orderController.getOrderById);

// PUT /api/orders/:id/status - Actualizar estado del pedido
router.put('/:id/status', orderController.updateOrderStatus);

// GET /api/orders/user/:userId - Obtener pedidos de un usuario
router.get('/user/:userId', orderController.getOrdersByUser);

// DELETE /api/orders/:id - Eliminar un pedido
router.delete('/:id', orderController.deleteOrder);

module.exports = router;