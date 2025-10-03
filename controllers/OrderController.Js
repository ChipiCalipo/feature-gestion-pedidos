// controllers/orderController.js

const Order = require('../models/Order');

// Simulamos una base de datos en memoria
let orders = [];
let nextId = 1;

/**
 * Controlador de Pedidos
 * Maneja todas las operaciones CRUD para pedidos
 */
const orderController = {
  
  /**
   * Crear un nuevo pedido
   * POST /api/orders
   */
  createOrder: (req, res) => {
    try {
      const { userId, items } = req.body;
      
      // Validar datos de entrada
      if (!userId || !items || items.length === 0) {
        return res.status(400).json({ 
          error: 'Datos incompletos',
          message: 'userId y items son requeridos'
        });
      }

      // Crear el pedido
      const order = new Order(
        nextId++,
        userId,
        items,
        0,
        'pendiente'
      );

      // Calcular el total automáticamente
      order.calculateTotal();

      // Validar el pedido
      order.validate();

      // Guardar en "base de datos"
      orders.push(order);

      console.log(`✅ Pedido #${order.id} creado exitosamente`);

      res.status(201).json({
        success: true,
        message: 'Pedido creado exitosamente',
        order: order
      });

    } catch (error) {
      console.error('❌ Error al crear pedido:', error.message);
      res.status(500).json({ 
        success: false,
        error: 'Error al crear pedido',
        details: error.message 
      });
    }
  },

  /**
   * Obtener todos los pedidos
   * GET /api/orders
   */
  getAllOrders: (req, res) => {
    try {
      res.status(200).json({
        success: true,
        count: orders.length,
        orders: orders
      });
    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: 'Error al obtener pedidos',
        details: error.message 
      });
    }
  },

  /**
   * Obtener un pedido específico por ID
   * GET /api/orders/:id
   */
  getOrderById: (req, res) => {
    try {
      const { id } = req.params;
      const order = orders.find(o => o.id === parseInt(id));

      if (!order) {
        return res.status(404).json({ 
          success: false,
          error: 'Pedido no encontrado',
          message: `No existe un pedido con ID ${id}`
        });
      }

      res.status(200).json({ 
        success: true,
        order: order 
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: 'Error al obtener pedido',
        details: error.message 
      });
    }
  },

  /**
   * Actualizar el estado de un pedido
   * PUT /api/orders/:id/status
   */
  updateOrderStatus: (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          error: 'El campo status es requerido'
        });
      }

      const order = orders.find(o => o.id === parseInt(id));

      if (!order) {
        return res.status(404).json({ 
          success: false,
          error: 'Pedido no encontrado'
        });
      }

      // Actualizar estado
      order.updateStatus(status);

      console.log(`📦 Pedido #${order.id} actualizado a: ${status}`);

      res.status(200).json({
        success: true,
        message: 'Estado actualizado exitosamente',
        order: order
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: 'Error al actualizar pedido',
        details: error.message 
      });
    }
  },

  /**
   * Obtener todos los pedidos de un usuario
   * GET /api/orders/user/:userId
   */
  getOrdersByUser: (req, res) => {
    try {
      const { userId } = req.params;
      const userOrders = orders.filter(o => o.userId === userId);

      res.status(200).json({
        success: true,
        count: userOrders.length,
        orders: userOrders
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: 'Error al obtener pedidos del usuario',
        details: error.message 
      });
    }
  },

  /**
   * Eliminar un pedido (Cancelar)
   * DELETE /api/orders/:id
   */
  deleteOrder: (req, res) => {
    try {
      const { id } = req.params;
      const orderIndex = orders.findIndex(o => o.id === parseInt(id));

      if (orderIndex === -1) {
        return res.status(404).json({ 
          success: false,
          error: 'Pedido no encontrado'
        });
      }

      // Eliminar el pedido
      const deletedOrder = orders.splice(orderIndex, 1)[0];

      console.log(`🗑️ Pedido #${id} eliminado`);

      res.status(200).json({
        success: true,
        message: 'Pedido eliminado exitosamente',
        order: deletedOrder
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: 'Error al eliminar pedido',
        details: error.message 
      });
    }
  }
};

module.exports = orderController;