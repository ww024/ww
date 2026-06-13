import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'rural_ride',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export async function connectDB(): Promise<void> {
  try {
    const connection = await pool.getConnection();
    console.log('数据库连接池创建成功');
    connection.release();
  } catch (error) {
    console.error('数据库连接失败:', error);
    throw error;
  }
}

export default pool;