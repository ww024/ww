import { Router, Request, Response } from 'express';
import Order from '../models/order.model';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// 创建订单
router.post('/create', authMiddleware, async (req: Request, res: Response) => {
  try {
    const {
      userId,
      startLocation,
      endLocation,
      startCoords,
      endCoords,
      passengerCount,
      remark,
      scheduledTime
    } = req.body;

    const order = await Order.create({
      userId,
      startLocation,
      endLocation,
      startCoords,
      endCoords,
      passengerCount,
      remark,
      scheduledTime,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.json({
      success: true,
      data: order,
      message: '订单创建成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '订单创建失败',
      error: error instanceof Error ? error.message : '未知错误'
    });
  }
});

// 获取订单列表
router.get('/list', authMiddleware, async (req: Request, res: Response) => {
  try {
    const { userId, driverId, status, page = 1, pageSize = 10 } = req.query;

    const orders = await Order.findAll({
      userId: userId as string,
      driverId: driverId as string,
      status: status as string,
      page: parseInt(page as string),
      pageSize: parseInt(pageSize as string)
    });

    res.json({
      success: true,
      data: orders,
      message: '获取订单列表成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取订单列表失败',
      error: error instanceof Error ? error.message : '未知错误'
    });
  }
});

// 获取订单详情
router.get('/:orderId', authMiddleware, async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: '订单不存在'
      });
    }

    res.json({
      success: true,
      data: order,
      message: '获取订单详情成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取订单详情失败',
      error: error instanceof Error ? error.message : '未知错误'
    });
  }
});

// 司机接单
router.post('/:orderId/accept', authMiddleware, async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;
    const { driverId } = req.body;

    const order = await Order.accept(orderId, driverId);

    res.json({
      success: true,
      data: order,
      message: '接单成功'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '接单失败',
      error: error instanceof Error ? error.message : '未知错误'
    });
  }
});

// 取消订单
router.post('/:orderId/cancel', authMiddleware, async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;
    const { cancelReason } = req.body;

    const order = await Order.cancel(orderId, cancelReason);

    res.json({
      success: true,
      data: order,
      message: '订单已取消'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '取消订单失败',
      error: error instanceof Error ? error.message : '未知错误'
    });
  }
});

// 完成订单
router.post('/:orderId/complete', authMiddleware, async (req: Request, res: Response) => {
  try {
    const { orderId } = req.params;
    const { actualPrice, paymentMethod } = req.body;

    const order = await Order.complete(orderId, actualPrice, paymentMethod);

    res.json({
      success: true,
      data: order,
      message: '订单已完成'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '完成订单失败',
      error: error instanceof Error ? error.message : '未知错误'
    });
  }
});

export default router;