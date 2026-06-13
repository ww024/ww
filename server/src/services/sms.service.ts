/**
 * 短信服务
 * 使用阿里云短信API
 */

import axios from 'axios';
import pool from '../config/database';

class SMSService {
  private accessKeyId: string;
  private accessKeySecret: string;
  private signName: string;

  constructor() {
    this.accessKeyId = process.env.ALIYUN_ACCESS_KEY_ID || '';
    this.accessKeySecret = process.env.ALIYUN_ACCESS_KEY_SECRET || '';
    this.signName = process.env.ALIYUN_SMS_SIGN_NAME || '城乡出行';
  }

  /**
   * 发送短信
   * @param phone 手机号
   * @param templateCode 模板代码
   * @param params 参数
   */
  async sendSMS(phone: string, templateCode: string, params: any): Promise<any> {
    try {
      const timestamp = new Date().toISOString().replace(/\.\d{3}/, '');
      const signatureNonce = Math.random().toString(36).substring(2);

      // 构建请求参数
      const queryParams = {
        AccessKeyId: this.accessKeyId,
        Action: 'SendSms',
        Format: 'JSON',
        PhoneNumbers: phone,
        RegionId: 'cn-hangzhou',
        SignName: this.signName,
        SignatureMethod: 'HMAC-SHA1',
        SignatureNonce: signatureNonce,
        SignatureVersion: '1.0',
        TemplateCode: templateCode,
        TemplateParam: JSON.stringify(params),
        Timestamp: timestamp,
        Version: '2017-05-25'
      };

      // 计算签名
      const signature = this.calculateSignature(queryParams);

      // 发送请求
      const response = await axios.get('https://dysmsapi.aliyuncs.com/', {
        params: {
          ...queryParams,
          Signature: signature
        }
      });

      // 记录日志
      await pool.execute(
        `INSERT INTO sms_logs (phone, template_code, params, content, status) VALUES (?, ?, ?, ?, ?)`,
        [
          phone,
          templateCode,
          JSON.stringify(params),
          JSON.stringify(params),
          response.data.Code === 'OK' ? 'success' : 'failed'
        ]
      );

      return {
        success: response.data.Code === 'OK',
        messageId: response.data.BizId,
        message: response.data.Message
      };
    } catch (error) {
      // 记录失败日志
      await pool.execute(
        `INSERT INTO sms_logs (phone, template_code, params, status, error_msg) VALUES (?, ?, ?, 'failed', ?)`,
        [
          phone,
          templateCode,
          JSON.stringify(params),
          error instanceof Error ? error.message : '未知错误'
        ]
      );

      throw new Error('短信发送失败');
    }
  }

  /**
   * 计算签名
   */
  private calculateSignature(params: any): string {
    const sortedKeys = Object.keys(params).sort();
    const canonicalizedQueryString = sortedKeys
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
      .join('&');

    const stringToSign = `GET&${encodeURIComponent('/')}&${encodeURIComponent(canonicalizedQueryString)}`;

    const hmac = require('crypto').createHmac('sha1', `${this.accessKeySecret}&`);
    hmac.update(stringToSign);
    return hmac.digest('base64');
  }

  /**
   * 发送接单成功通知
   */
  async sendOrderAcceptedNotice(phone: string, orderInfo: any): Promise<any> {
    const templateCode = process.env.ALIYUN_SMS_TEMPLATE_CODE_ORDER_ACCEPTED || 'SMS_123456789';
    const params = {
      driverName: orderInfo.driverName,
      driverPhone: orderInfo.driverPhone,
      vehicleNumber: orderInfo.vehicleNumber,
      estimatedTime: orderInfo.estimatedTime
    };

    return await this.sendSMS(phone, templateCode, params);
  }

  /**
   * 发送订单超时提醒
   */
  async sendOrderTimeoutNotice(phone: string, orderInfo: any): Promise<any> {
    const templateCode = process.env.ALIYUN_SMS_TEMPLATE_CODE_ORDER_TIMEOUT || 'SMS_123456790';
    const params = {
      orderId: orderInfo.orderId,
      startLocation: orderInfo.startLocation,
      endLocation: orderInfo.endLocation
    };

    return await this.sendSMS(phone, templateCode, params);
  }

  /**
   * 发送到站提醒
   */
  async sendArrivalNotice(phone: string, orderInfo: any): Promise<any> {
    const templateCode = process.env.ALIYUN_SMS_TEMPLATE_CODE_ARRIVAL || 'SMS_123456791';
    const params = {
      driverName: orderInfo.driverName,
      endLocation: orderInfo.endLocation
    };

    return await this.sendSMS(phone, templateCode, params);
  }

  /**
   * 发送安全提示
   */
  async sendSafetyNotice(phone: string): Promise<any> {
    const templateCode = process.env.ALIYUN_SMS_TEMPLATE_CODE_SAFETY || 'SMS_123456792';
    const params = {};

    return await this.sendSMS(phone, templateCode, params);
  }

  /**
   * 批量发送短信
   */
  async batchSendSMS(phones: string[], templateCode: string, params: any): Promise<any[]> {
    const results = [];

    for (const phone of phones) {
      try {
        const result = await this.sendSMS(phone, templateCode, params);
        results.push({ phone, ...result });
      } catch (error) {
        results.push({
          phone,
          success: false,
          error: error instanceof Error ? error.message : '发送失败'
        });
      }
    }

    return results;
  }
}

export default new SMSService();