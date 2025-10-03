// models/Order.js

/**
 * Modelo de Pedido
 * Representa un pedido en el sistema de e-commerce
 */
class Order {
  constructor(id, userId, items, total, status, date) {
    this.id = id;
    this.userId = userId;
    this.items = items; // Array de productos [{name, price, quantity}]
    this.total = total;
    this.status = status; // 'pendiente', 'procesando', 'enviado', 'entregado', 'cancelado'
    this.date = date || new Date();
  }

  /**
   * Valida que el pedido tenga todos los datos requeridos
   * @returns {boolean} true si es válido
   * @throws {Error} si faltan datos
   */
  validate() {
    if (!this.userId) {
      throw new Error('El ID de usuario es requerido');
    }
    
    if (!this.items || this.items.length === 0) {
      throw new Error('El pedido debe tener al menos un producto');
    }
    
    if (this.total <= 0) {
      throw new Error('El total debe ser mayor a 0');
    }
    
    return true;
  }

  /**
   * Calcula el total del pedido basado en los items
   * @returns {number} total calculado
   */
  calculateTotal() {
    this.total = this.items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
    return this.total;
  }

  /**
   * Actualiza el estado del pedido
   * @param {string} newStatus - nuevo estado
   * @throws {Error} si el estado no es válido
   */
  updateStatus(newStatus) {
    const validStatuses = ['pendiente', 'procesando', 'enviado', 'entregado', 'cancelado'];
    
    if (!validStatuses.includes(newStatus)) {
      throw new Error(`Estado inválido. Debe ser uno de: ${validStatuses.join(', ')}`);
    }
    
    this.status = newStatus;
  }

  /**
   * Obtiene un resumen del pedido
   * @returns {object} resumen del pedido
   */
  getSummary() {
    return {
      id: this.id,
      userId: this.userId,
      itemCount: this.items.length,
      total: this.total,
      status: this.status,
      date: this.date
    };
  }
}

module.exports = Order;