/**
 * 微信支付服务
 */

import axios from 'axios';
import crypto from 'crypto';
import pool from '../config/database';

class WechatPayService {
  private appId: string;
  private mchId: string;
  private apiKey: string;
  private certPath: string;

  constructor() {
    this.appId = process.env.WECHAT_APPID || '';
    this.mchId = process.env.WECHAT_PAY_MCHID || '';
    this.apiKey = process.env.WECHAT_PAY_KEY || '';
    this.certPath = process.env.WECHAT_PAY_CERT_PATH || '';
  }

  /**
   * 创建支付订单
   * @param orderId 订单ID
   * @param amount 金额（分）
   * @param body 商品描述
   * @param openid 用户openid
   */
  async createPayment(
    orderId: string,
    amount: number,
    body: string,
    openid: string
  ): Promise<any> {
    try {
      const nonceStr = crypto.randomBytes(16).toString('hex');
      const timestamp = Math.floor(Date.now() / 1000);
      const outTradeNo = `RR${Date.now()}${orderId}`;

      const params = {
        appid: this.appId,
        mch_id: this.mchId,
        nonce_str: nonceStr,
        body: body,
        out_trade_no: outTradeNo,
        total_fee: amount,
        spbill_create_ip: '127.0.0.1',
        notify_url: `${process.env.API_URL}/payment/notify`,
        trade_type: 'JSAPI',
        openid: openid
      };

      // 生成签名
      const sign = this.generateSignature(params);
      params.sign = sign;

      // 调用微信支付统一下单接口
      const xmlData = this.buildXml(params);
      const response = await axios.post(
        'https://api.mch.weixin.qq.com/pay/unifiedorder',
        xmlData,
        {
          headers: { 'Content-Type': 'application/xml' }
        }
      );

      const result = this.parseXml(response.data);

      if (result.return_code !== 'SUCCESS' || result.result_code !== 'SUCCESS') {
        throw new Error(result.return_msg || '创建支付订单失败');
      }

      // 生成小程序支付参数
      const payParams = {
        appId: this.appId,
        timeStamp: timestamp.toString(),
        nonceStr: nonceStr,
        package: `prepay_id=${result.prepay_id}`,
        signType: 'MD5',
        paySign: this.generateSignature({
          appId: this.appId,
          timeStamp: timestamp.toString(),
          nonceStr: nonceStr,
          package: `prepay_id=${result.prepay_id}`,
          signType: 'MD5'
        })
      };

      // 记录支付订单
      await pool.execute(
        `INSERT INTO payment_records (order_id, out_trade_no, amount, status, created_at) VALUES (?, ?, ?, 'pending', NOW())`,
        [orderId, outTradeNo, amount]
      );

      return {
        success: true,
        prepayId: result.prepay_id,
        payParams,
        outTradeNo
      };
    } catch (error) {
      console.error('创建支付订单失败:', error);
      throw new Error('创建支付订单失败');
    }
  }

  /**
   * 处理支付回调
   * @param xmlData 回调XML数据
   */
  async handlePaymentNotify(xmlData: string): Promise<any> {
    try {
      const result = this.parseXml(xmlData);

      // 验证签名
      const sign = result.sign;
      delete result.sign;
      const calculatedSign = this.generateSignature(result);

      if (sign !== calculatedSign) {
        throw new Error('签名验证失败');
      }

      if (result.return_code !== 'SUCCESS' || result.result_code !== 'SUCCESS') {
        throw new Error('支付失败');
      }

      const outTradeNo = result.out_trade_no;
      const transactionId = result.transaction_id;

      // 更新支付记录
      await pool.execute(
        `UPDATE payment_records SET status = 'success', transaction_id = ?, paid_at = NOW() WHERE out_trade_no = ?`,
        [transactionId, outTradeNo]
      );

      // 更新订单状态
      const [paymentRows] = await pool.execute(
        'SELECT order_id FROM payment_records WHERE out_trade_no = ?',
        [outTradeNo]
      );
      const payment = (paymentRows as any[])[0];

      if (payment) {
        await pool.execute(
          `UPDATE orders SET payment_method = 'wechat', payment_status = 'paid', updated_at = NOW() WHERE id = ?`,
          [payment.order_id]
        );
      }

      return {
        success: true,
        outTradeNo,
        transactionId
      };
    } catch (error) {
      console.error('处理支付回调失败:', error);
      throw new Error('处理支付回调失败');
    }
  }

  /**
   * 查询支付订单
   * @param outTradeNo 商户订单号
   */
  async queryPayment(outTradeNo: string): Promise<any> {
    try {
      const nonceStr = crypto.randomBytes(16).toString('hex');

      const params = {
        appid: this.appId,
        mch_id: this.mchId,
        out_trade_no: outTradeNo,
        nonce_str: nonceStr
      };

      const sign = this.generateSignature(params);
      params.sign = sign;

      const xmlData = this.buildXml(params);
      const response = await axios.post(
        'https://api.mch.weixin.qq.com/pay/orderquery',
        xmlData,
        {
          headers: { 'Content-Type': 'application/xml' }
        }
      );

      const result = this.parseXml(response.data);

      if (result.return_code !== 'SUCCESS') {
        throw new Error(result.return_msg || '查询支付订单失败');
      }

      return {
        success: true,
        tradeState: result.trade_state,
        transactionId: result.transaction_id,
        totalFee: result.total_fee,
        timeEnd: result.time_end
      };
    } catch (error) {
      console.error('查询支付订单失败:', error);
      throw new Error('查询支付订单失败');
    }
  }

  /**
   * 关闭支付订单
   * @param outTradeNo 商户订单号
   */
  async closePayment(outTradeNo: string): Promise<any> {
    try {
      const nonceStr = crypto.randomBytes(16).toString('hex');

      const params = {
        appid: this.appId,
        mch_id: this.mchId,
        out_trade_no: outTradeNo,
        nonce_str: nonceStr
      };

      const sign = this.generateSignature(params);
      params.sign = sign;

      const xmlData = this.buildXml(params);
      const response = await axios.post(
        'https://api.mch.weixin.qq.com/pay/closeorder',
        xmlData,
        {
          headers: { 'Content-Type': 'application/xml' }
        }
      );

      const result = this.parseXml(response.data);

      if (result.return_code !== 'SUCCESS') {
        throw new Error(result.return_msg || '关闭支付订单失败');
      }

      // 更新支付记录状态
      await pool.execute(
        `UPDATE payment_records SET status = 'closed', closed_at = NOW() WHERE out_trade_no = ?`,
        [outTradeNo]
      );

      return {
        success: true,
        message: '订单已关闭'
      };
    } catch (error) {
      console.error('关闭支付订单失败:', error);
      throw new Error('关闭支付订单失败');
    }
  }

  /**
   * 生成签名
   */
  private generateSignature(params: any): string {
    const sortedKeys = Object.keys(params).sort();
    const stringA = sortedKeys
      .filter(key => params[key] !== undefined && params[key] !== '')
      .map(key => `${key}=${params[key]}`)
      .join('&');

    const stringSignTemp = `${stringA}&key=${this.apiKey}`;
    const sign = crypto.createHash('md5').update(stringSignTemp).digest('hex').toUpperCase();

    return sign;
  }

  /**
   * 构建XML
   */
  private buildXml(params: any): string {
    const xml = Object.keys(params)
      .map(key => `<${key}>${params[key]}</${key}>`)
      .join('');
    return `<xml>${xml}</xml>`;
  }

  /**
   * 解析XML
   */
  private parseXml(xml: string): any {
    const result: any = {};
    const regex = /<(\w+)>([^<]*)<\/\w+>/g;
    let match;

    while ((match = regex.exec(xml)) !== null) {
      result[match[1]] = match[2];
    }

    return result;
  }
}

export default new WechatPayService();