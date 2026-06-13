-- 创建数据库
CREATE DATABASE IF NOT EXISTS rural_ride DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE rural_ride;

-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  openid VARCHAR(100) UNIQUE COMMENT '微信openid',
  phone VARCHAR(20) COMMENT '手机号',
  name VARCHAR(50) COMMENT '姓名',
  avatar VARCHAR(255) COMMENT '头像',
  gender TINYINT COMMENT '性别 0未知 1男 2女',
  age INT COMMENT '年龄',
  address VARCHAR(255) COMMENT '地址',
  village VARCHAR(100) COMMENT '所属村庄',
  is_elderly BOOLEAN DEFAULT FALSE COMMENT '是否老年人',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_phone (phone),
  INDEX idx_openid (openid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 司机表
CREATE TABLE IF NOT EXISTS drivers (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  openid VARCHAR(100) UNIQUE COMMENT '微信openid',
  phone VARCHAR(20) COMMENT '手机号',
  name VARCHAR(50) COMMENT '姓名',
  avatar VARCHAR(255) COMMENT '头像',
  gender TINYINT COMMENT '性别',
  id_card VARCHAR(18) COMMENT '身份证号',
  license_number VARCHAR(50) COMMENT '驾驶证号',
  license_type VARCHAR(10) COMMENT '驾驶证类型',
  license_expiry DATE COMMENT '驾驶证有效期',
  vehicle_id BIGINT COMMENT '车辆ID',
  status ENUM('pending', 'approved', 'rejected', 'banned') DEFAULT 'pending' COMMENT '状态',
  rating DECIMAL(3,2) DEFAULT 5.0 COMMENT '评分',
  total_orders INT DEFAULT 0 COMMENT '总订单数',
  total_income DECIMAL(10,2) DEFAULT 0 COMMENT '总收入',
  is_online BOOLEAN DEFAULT FALSE COMMENT '是否在线',
  current_lat DECIMAL(10,7) COMMENT '当前纬度',
  current_lng DECIMAL(10,7) COMMENT '当前经度',
  last_location_update TIMESTAMP COMMENT '最后位置更新时间',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_phone (phone),
  INDEX idx_status (status),
  INDEX idx_online (is_online)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='司机表';

-- 车辆表
CREATE TABLE IF NOT EXISTS vehicles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  driver_id BIGINT COMMENT '司机ID',
  plate_number VARCHAR(20) COMMENT '车牌号',
  vehicle_type VARCHAR(50) COMMENT '车辆类型',
  brand VARCHAR(50) COMMENT '品牌',
  model VARCHAR(50) COMMENT '型号',
  color VARCHAR(20) COMMENT '颜色',
  seat_count INT COMMENT '座位数',
  vehicle_license VARCHAR(100) COMMENT '行驶证照片',
  insurance_expiry DATE COMMENT '保险到期日',
  inspection_expiry DATE COMMENT '年检到期日',
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending' COMMENT '状态',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (driver_id) REFERENCES drivers(id),
  INDEX idx_plate (plate_number),
  INDEX idx_driver (driver_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='车辆表';

-- 订单表
CREATE TABLE IF NOT EXISTS orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_no VARCHAR(50) UNIQUE COMMENT '订单号',
  user_id BIGINT COMMENT '用户ID',
  driver_id BIGINT COMMENT '司机ID',
  vehicle_id BIGINT COMMENT '车辆ID',
  start_location VARCHAR(255) COMMENT '起点地址',
  end_location VARCHAR(255) COMMENT '终点地址',
  start_coords JSON COMMENT '起点坐标',
  end_coords JSON COMMENT '终点坐标',
  distance DECIMAL(10,2) COMMENT '距离(米)',
  duration INT COMMENT '预计时长(秒)',
  passenger_count INT DEFAULT 1 COMMENT '乘客数量',
  remark TEXT COMMENT '备注',
  scheduled_time TIMESTAMP COMMENT '预约时间',
  status ENUM('pending', 'accepted', 'driver_arrived', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending' COMMENT '状态',
  price DECIMAL(10,2) COMMENT '预估价格',
  actual_price DECIMAL(10,2) COMMENT '实际价格',
  payment_method ENUM('wechat', 'cash') COMMENT '支付方式',
  cancel_reason VARCHAR(255) COMMENT '取消原因',
  cancel_by ENUM('user', 'driver', 'system') COMMENT '取消方',
  rating INT COMMENT '评分 1-5',
  comment TEXT COMMENT '评价',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  completed_at TIMESTAMP COMMENT '完成时间',
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (driver_id) REFERENCES drivers(id),
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
  INDEX idx_user (user_id),
  INDEX idx_driver (driver_id),
  INDEX idx_status (status),
  INDEX idx_created (created_at),
  INDEX idx_order_no (order_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

-- 司机位置记录表
CREATE TABLE IF NOT EXISTS driver_locations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  driver_id BIGINT COMMENT '司机ID',
  lat DECIMAL(10,7) COMMENT '纬度',
  lng DECIMAL(10,7) COMMENT '经度',
  speed DECIMAL(5,2) COMMENT '速度(km/h)',
  heading DECIMAL(5,2) COMMENT '方向角',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (driver_id) REFERENCES drivers(id),
  INDEX idx_driver_time (driver_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='司机位置记录表';

-- 订单轨迹表
CREATE TABLE IF NOT EXISTS order_tracks (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT COMMENT '订单ID',
  lat DECIMAL(10,7) COMMENT '纬度',
  lng DECIMAL(10,7) COMMENT '经度',
  speed DECIMAL(5,2) COMMENT '速度',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  INDEX idx_order (order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单轨迹表';

-- 村庄服务点表
CREATE TABLE IF NOT EXISTS service_points (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) COMMENT '服务点名称',
  village VARCHAR(100) COMMENT '所属村庄',
  address VARCHAR(255) COMMENT '地址',
  coords JSON COMMENT '坐标',
  contact_person VARCHAR(50) COMMENT '联系人',
  contact_phone VARCHAR(20) COMMENT '联系电话',
  type ENUM('village_committee', 'store', 'other') COMMENT '类型',
  status ENUM('active', 'inactive') DEFAULT 'active' COMMENT '状态',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_village (village),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='村庄服务点表';

-- 系统配置表
CREATE TABLE IF NOT EXISTS system_config (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  config_key VARCHAR(100) UNIQUE COMMENT '配置键',
  config_value TEXT COMMENT '配置值',
  description VARCHAR(255) COMMENT '描述',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_key (config_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统配置表';

-- 短信记录表
CREATE TABLE IF NOT EXISTS sms_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  phone VARCHAR(20) COMMENT '手机号',
  template_code VARCHAR(50) COMMENT '模板代码',
  params JSON COMMENT '参数',
  content TEXT COMMENT '内容',
  status ENUM('pending', 'success', 'failed') COMMENT '状态',
  error_msg VARCHAR(255) COMMENT '错误信息',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_phone (phone),
  INDEX idx_status (status),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='短信记录表';

-- 语音识别记录表
CREATE TABLE IF NOT EXISTS voice_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT COMMENT '用户ID',
  phone VARCHAR(20) COMMENT '来电号码',
  audio_url VARCHAR(255) COMMENT '音频URL',
  text TEXT COMMENT '识别文本',
  order_id BIGINT COMMENT '关联订单ID',
  status ENUM('pending', 'success', 'failed') COMMENT '状态',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (order_id) REFERENCES orders(id),
  INDEX idx_phone (phone),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='语音识别记录表';

-- 插入初始系统配置
INSERT INTO system_config (config_key, config_value, description) VALUES
('base_price', '5', '起步价(元)'),
('price_per_km', '2', '每公里价格(元)'),
('order_timeout', '300', '订单超时时间(秒)'),
('driver_radius', '5000', '司机接单半径(米)'),
('max_wait_time', '600', '最大等待时间(秒)'),
('commission_rate', '0.1', '平台抽成比例');

-- 创建视图：司机实时状态视图
CREATE OR REPLACE VIEW v_driver_status AS
SELECT
  d.id,
  d.name,
  d.phone,
  d.rating,
  d.total_orders,
  d.is_online,
  d.current_lat,
  d.current_lng,
  d.last_location_update,
  v.plate_number,
  v.vehicle_type,
  v.brand,
  v.model,
  v.color,
  v.seat_count
FROM drivers d
LEFT JOIN vehicles v ON d.vehicle_id = v.id
WHERE d.status = 'approved';

-- 创建视图：订单统计视图
CREATE OR REPLACE VIEW v_order_stats AS
SELECT
  DATE(created_at) as date,
  COUNT(*) as total_orders,
  COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_orders,
  COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders,
  SUM(CASE WHEN status = 'completed' THEN actual_price ELSE 0 END) as total_income,
  AVG(CASE WHEN status = 'completed' THEN actual_price END) as avg_price
FROM orders
GROUP BY DATE(created_at);