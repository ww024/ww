import pool from '../config/database';

export interface Order {
  id: string;
  userId: string;
  driverId?: string;
  startLocation: string;
  endLocation: string;
  startCoords: { lat: number; lng: number };
  endCoords: { lat: number; lng: number };
  passengerCount: number;
  remark?: string;
  scheduledTime?: Date;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  price?: number;
  actualPrice?: number;
  paymentMethod?: 'wechat' | 'cash';
  cancelReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

class OrderModel {
  // 创建订单
  async create(orderData: Partial<Order>): Promise<Order> {
    const [result] = await pool.execute(
      `INSERT INTO orders (
        user_id, start_location, end_location, start_coords, end_coords,
        passenger_count, remark, scheduled_time, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        orderData.userId,
        orderData.startLocation,
        orderData.endLocation,
        JSON.stringify(orderData.startCoords),
        JSON.stringify(orderData.endCoords),
        orderData.passengerCount,
        orderData.remark,
        orderData.scheduledTime,
        orderData.status || 'pending',
        orderData.createdAt,
        orderData.updatedAt
      ]
    );

    const insertResult = result as any;
    return this.findById(insertResult.insertId);
  }

  // 根据ID查询订单
  async findById(orderId: string): Promise<Order | null> {
    const [rows] = await pool.execute(
      'SELECT * FROM orders WHERE id = ?',
      [orderId]
    );

    const orders = rows as any[];
    if (orders.length === 0) return null;

    return this.formatOrder(orders[0]);
  }

  // 查询订单列表
  async findAll(params: {
    userId?: string;
    driverId?: string;
    status?: string;
    page: number;
    pageSize: number;
  }): Promise<{ orders: Order[]; total: number }> {
    let sql = 'SELECT * FROM orders WHERE 1=1';
    const values: any[] = [];

    if (params.userId) {
      sql += ' AND user_id = ?';
      values.push(params.userId);
    }

    if (params.driverId) {
      sql += ' AND driver_id = ?';
      values.push(params.driverId);
    }

    if (params.status) {
      sql += ' AND status = ?';
      values.push(params.status);
    }

    // 获取总数
    const [countRows] = await pool.execute(
      sql.replace('SELECT *', 'SELECT COUNT(*) as total'),
      values
    );
    const total = (countRows as any[])[0].total;

    // 分页查询
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    values.push(params.pageSize, (params.page - 1) * params.pageSize);

    const [rows] = await pool.execute(sql, values);
    const orders = (rows as any[]).map(row => this.formatOrder(row));

    return { orders, total };
  }

  // 司机接单
  async accept(orderId: string, driverId: string): Promise<Order> {
    await pool.execute(
      `UPDATE orders SET driver_id = ?, status = 'accepted', updated_at = NOW() WHERE id = ?`,
      [driverId, orderId]
    );

    return this.findById(orderId) as Promise<Order>;
  }

  // 取消订单
  async cancel(orderId: string, cancelReason: string): Promise<Order> {
    await pool.execute(
      `UPDATE orders SET status = 'cancelled', cancel_reason = ?, updated_at = NOW() WHERE id = ?`,
      [cancelReason, orderId]
    );

    return this.findById(orderId) as Promise<Order>;
  }

  // 完成订单
  async complete(orderId: string, actualPrice: number, paymentMethod: string): Promise<Order> {
    await pool.execute(
      `UPDATE orders SET status = 'completed', actual_price = ?, payment_method = ?, updated_at = NOW() WHERE id = ?`,
      [actualPrice, paymentMethod, orderId]
    );

    return this.findById(orderId) as Promise<Order>;
  }

  // 格式化订单数据
  private formatOrder(row: any): Order {
    return {
      id: row.id.toString(),
      userId: row.user_id,
      driverId: row.driver_id?.toString(),
      startLocation: row.start_location,
      endLocation: row.end_location,
      startCoords: JSON.parse(row.start_coords),
      endCoords: JSON.parse(row.end_coords),
      passengerCount: row.passenger_count,
      remark: row.remark,
      scheduledTime: row.scheduled_time,
      status: row.status,
      price: row.price,
      actualPrice: row.actual_price,
      paymentMethod: row.payment_method,
      cancelReason: row.cancel_reason,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }
}

export default new OrderModel();