/**
 * 核心算法服务
 * 包含：就近抢单派单算法、城乡双向返程匹配算法、早晚潮汐客流预测算法
 */

import pool from '../config/database';

// 地理位置相关工具函数
class GeoUtils {
  /**
   * 计算两点之间的距离（米）
   * 使用 Haversine 公式
   */
  static calculateDistance(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number
  ): number {
    const R = 6371000; // 地球半径（米）
    const dLat = this.toRad(lat2 - lat1);
    const dLng = this.toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) *
        Math.cos(this.toRad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * 角度转弧度
   */
  static toRad(deg: number): number {
    return deg * (Math.PI / 180);
  }

  /**
   * 判断点是否在指定半径范围内
   */
  static isWithinRadius(
    centerLat: number,
    centerLng: number,
    pointLat: number,
    pointLng: number,
    radius: number
  ): boolean {
    const distance = this.calculateDistance(centerLat, centerLng, pointLat, pointLng);
    return distance <= radius;
  }
}

/**
 * 就近抢单派单算法
 */
export class DispatchAlgorithm {
  /**
   * 查找附近可用司机
   * @param orderId 订单ID
   * @param radius 搜索半径（米）
   * @param limit 返回司机数量限制
   */
  static async findNearbyDrivers(
    orderId: string,
    radius: number = 5000,
    limit: number = 10
  ): Promise<any[]> {
    // 获取订单信息
    const [orderRows] = await pool.execute(
      'SELECT * FROM orders WHERE id = ?',
      [orderId]
    );
    const order = (orderRows as any[])[0];

    if (!order) {
      throw new Error('订单不存在');
    }

    const startCoords = JSON.parse(order.start_coords);

    // 查询在线且空闲的司机
    const [driverRows] = await pool.execute(
      `SELECT
        d.id,
        d.name,
        d.phone,
        d.rating,
        d.total_orders,
        d.current_lat,
        d.current_lng,
        d.last_location_update,
        v.plate_number,
        v.vehicle_type,
        v.brand,
        v.model,
        v.seat_count
      FROM drivers d
      LEFT JOIN vehicles v ON d.vehicle_id = v.id
      WHERE d.status = 'approved'
        AND d.is_online = 1
        AND d.current_lat IS NOT NULL
        AND d.current_lng IS NOT NULL
        AND d.id NOT IN (
          SELECT driver_id FROM orders
          WHERE status IN ('accepted', 'in_progress')
        )`
    );

    const drivers = driverRows as any[];

    // 计算距离并筛选
    const nearbyDrivers = drivers
      .map(driver => ({
        ...driver,
        distance: GeoUtils.calculateDistance(
          startCoords.lat,
          startCoords.lng,
          driver.current_lat,
          driver.current_lng
        )
      }))
      .filter(driver => driver.distance <= radius)
      .sort((a, b) => {
        // 综合评分：距离 + 司机评分 + 订单数量
        const scoreA = this.calculateDriverScore(a);
        const scoreB = this.calculateDriverScore(b);
        return scoreB - scoreA;
      })
      .slice(0, limit);

    return nearbyDrivers;
  }

  /**
   * 计算司机综合评分
   */
  private static calculateDriverScore(driver: any): number {
    const distanceScore = Math.max(0, 100 - driver.distance / 100); // 距离越近分数越高
    const ratingScore = driver.rating * 20; // 评分 0-5 转换为 0-100
    const experienceScore = Math.min(100, driver.total_orders); // 订单数量

    // 权重：距离 50%，评分 30%，经验 20%
    return distanceScore * 0.5 + ratingScore * 0.3 + experienceScore * 0.2;
  }

  /**
   * 自动派单
   * @param orderId 订单ID
   */
  static async autoDispatch(orderId: string): Promise<any> {
    const nearbyDrivers = await this.findNearbyDrivers(orderId, 5000, 5);

    if (nearbyDrivers.length === 0) {
      return {
        success: false,
        message: '附近暂无可用司机'
      };
    }

    // 选择最佳司机
    const bestDriver = nearbyDrivers[0];

    // 更新订单状态
    await pool.execute(
      `UPDATE orders SET driver_id = ?, status = 'accepted', updated_at = NOW() WHERE id = ?`,
      [bestDriver.id, orderId]
    );

    return {
      success: true,
      driver: bestDriver,
      message: '派单成功'
    };
  }
}

/**
 * 城乡双向返程匹配算法
 */
export class ReturnTripMatching {
  /**
   * 查找返程匹配订单
   * @param orderId 当前订单ID
   */
  static async findReturnTripMatches(orderId: string): Promise<any[]> {
    // 获取当前订单信息
    const [orderRows] = await pool.execute(
      'SELECT * FROM orders WHERE id = ?',
      [orderId]
    );
    const order = (orderRows as any[])[0];

    if (!order) {
      throw new Error('订单不存在');
    }

    const startCoords = JSON.parse(order.start_coords);
    const endCoords = JSON.parse(order.end_coords);

    // 查找返程订单（终点附近 -> 起点附近）
    const [matchRows] = await pool.execute(
      `SELECT
        o.id,
        o.order_no,
        o.start_location,
        o.end_location,
        o.start_coords,
        o.end_coords,
        o.scheduled_time,
        o.passenger_count,
        o.price,
        o.created_at
      FROM orders o
      WHERE o.status = 'pending'
        AND o.id != ?
        AND o.scheduled_time >= NOW()
        AND o.scheduled_time <= DATE_ADD(NOW(), INTERVAL 2 HOUR)
      ORDER BY o.scheduled_time ASC`,
      [orderId]
    );

    const matches = matchRows as any[];

    // 计算匹配度
    const matchedOrders = matches
      .map(match => {
        const matchStartCoords = JSON.parse(match.start_coords);
        const matchEndCoords = JSON.parse(match.end_coords);

        // 返程订单起点应该在当前订单终点附近
        const startDistance = GeoUtils.calculateDistance(
          endCoords.lat,
          endCoords.lng,
          matchStartCoords.lat,
          matchStartCoords.lng
        );

        // 返程订单终点应该在当前订单起点附近
        const endDistance = GeoUtils.calculateDistance(
          startCoords.lat,
          startCoords.lng,
          matchEndCoords.lat,
          matchEndCoords.lng
        );

        // 匹配度计算
        const matchScore = this.calculateMatchScore(
          startDistance,
          endDistance,
          match.scheduled_time
        );

        return {
          ...match,
          startDistance,
          endDistance,
          matchScore
        };
      })
      .filter(match => match.matchScore > 0.6) // 匹配度阈值
      .sort((a, b) => b.matchScore - a.matchScore);

    return matchedOrders;
  }

  /**
   * 计算匹配度评分
   */
  private static calculateMatchScore(
    startDistance: number,
    endDistance: number,
    scheduledTime: Date
  ): number {
    // 距离评分（距离越近分数越高）
    const startDistanceScore = Math.max(0, 1 - startDistance / 3000); // 3公里内
    const endDistanceScore = Math.max(0, 1 - endDistance / 3000);

    // 时间评分（时间越接近分数越高）
    const timeDiff = new Date(scheduledTime).getTime() - Date.now();
    const hoursDiff = timeDiff / (1000 * 60 * 60);
    const timeScore = Math.max(0, 1 - hoursDiff / 2); // 2小时内

    // 综合评分：起点距离 30%，终点距离 30%，时间 40%
    return startDistanceScore * 0.3 + endDistanceScore * 0.3 + timeScore * 0.4;
  }
}

/**
 * 早晚潮汐客流预测算法
 */
export class PassengerFlowPrediction {
  /**
   * 预测未来时段的客流量
   * @param region 区域（可选）
   * @param hours 预测未来多少小时
   */
  static async predictPassengerFlow(region?: string, hours: number = 24): Promise<any> {
    // 获取历史订单数据
    const [orderRows] = await pool.execute(
      `SELECT
        HOUR(created_at) as hour,
        DAYOFWEEK(created_at) as day_of_week,
        COUNT(*) as order_count,
        AVG(actual_price) as avg_price
      FROM orders
      WHERE status = 'completed'
        AND created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      GROUP BY HOUR(created_at), DAYOFWEEK(created_at)
      ORDER BY hour, day_of_week`
    );

    const historicalData = orderRows as any[];

    // 构建预测模型（简化版：基于历史平均值）
    const predictions = [];
    const now = new Date();

    for (let i = 0; i < hours; i++) {
      const futureTime = new Date(now.getTime() + i * 60 * 60 * 1000);
      const hour = futureTime.getHours();
      const dayOfWeek = futureTime.getDay() + 1; // MySQL DAYOFWEEK: 1=Sunday, 7=Saturday

      // 查找对应时段的历史数据
      const historicalRecords = historicalData.filter(
        r => r.hour === hour && r.day_of_week === dayOfWeek
      );

      let predictedCount = 0;
      let predictedPrice = 0;

      if (historicalRecords.length > 0) {
        predictedCount = Math.round(
          historicalRecords.reduce((sum, r) => sum + r.order_count, 0) /
            historicalRecords.length
        );
        predictedPrice = Math.round(
          historicalRecords.reduce((sum, r) => sum + r.avg_price, 0) /
            historicalRecords.length
        );
      }

      // 添加潮汐因子
      const tideFactor = this.getTideFactor(hour);
      predictedCount = Math.round(predictedCount * tideFactor);

      predictions.push({
        time: futureTime,
        hour,
        dayOfWeek,
        predictedOrderCount: predictedCount,
        predictedAvgPrice: predictedPrice,
        tideFactor,
        level: this.getFlowLevel(predictedCount)
      });
    }

    return {
      predictions,
      summary: {
        totalPredictedOrders: predictions.reduce((sum, p) => sum + p.predictedOrderCount, 0),
        avgPredictedOrders: Math.round(
          predictions.reduce((sum, p) => sum + p.predictedOrderCount, 0) / predictions.length
        ),
        peakHours: this.getPeakHours(predictions),
        lowHours: this.getLowHours(predictions)
      }
    };
  }

  /**
   * 获取潮汐因子
   */
  private static getTideFactor(hour: number): number {
    // 早高峰 7-9
    if (hour >= 7 && hour <= 9) {
      return 1.5;
    }
    // 晚高峰 17-19
    if (hour >= 17 && hour <= 19) {
      return 1.5;
    }
    // 午间 11-13
    if (hour >= 11 && hour <= 13) {
      return 1.2;
    }
    // 深夜 0-5
    if (hour >= 0 && hour <= 5) {
      return 0.5;
    }
    // 其他时段
    return 1.0;
  }

  /**
   * 获取客流等级
   */
  private static getFlowLevel(count: number): string {
    if (count >= 20) return 'high';
    if (count >= 10) return 'medium';
    return 'low';
  }

  /**
   * 获取高峰时段
   */
  private static getPeakHours(predictions: any[]): number[] {
    return predictions
      .filter(p => p.level === 'high')
      .map(p => p.hour);
  }

  /**
   * 获取低谷时段
   */
  private static getLowHours(predictions: any[]): number[] {
    return predictions
      .filter(p => p.level === 'low')
      .map(p => p.hour);
  }

  /**
   * 获取司机调度建议
   */
  static async getDriverScheduleAdvice(): Promise<any> {
    const prediction = await this.predictPassengerFlow(undefined, 12);

    const advice = {
      urgent: [], // 紧急需要司机
      normal: [], // 正常配置
      sufficient: [] // 司机充足
    };

    prediction.predictions.forEach(p => {
      if (p.level === 'high') {
        advice.urgent.push({
          hour: p.hour,
          suggestedDrivers: Math.ceil(p.predictedOrderCount / 2), // 假设每个司机每小时能完成2单
          reason: '高峰时段，建议增加司机数量'
        });
      } else if (p.level === 'medium') {
        advice.normal.push({
          hour: p.hour,
          suggestedDrivers: Math.ceil(p.predictedOrderCount / 2),
          reason: '正常时段，保持标准配置'
        });
      } else {
        advice.sufficient.push({
          hour: p.hour,
          suggestedDrivers: Math.ceil(p.predictedOrderCount / 2),
          reason: '低谷时段，可适当减少司机'
        });
      }
    });

    return advice;
  }
}

export default {
  DispatchAlgorithm,
  ReturnTripMatching,
  PassengerFlowPrediction
};