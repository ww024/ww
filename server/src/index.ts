import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { connectDB } from './config/database';
import { connectRedis } from './config/redis';
import orderRoutes from './routes/order.routes';
import userRoutes from './routes/user.routes';
import driverRoutes from './routes/driver.routes';
import adminRoutes from './routes/admin.routes';
import { errorHandler } from './middleware/error.middleware';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: '城乡智慧出行服务平台 API',
    version: '1.0.0'
  });
});

app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/admin', adminRoutes);

// 错误处理
app.use(errorHandler);

// 启动服务
async function startServer() {
  try {
    // 连接数据库
    await connectDB();
    console.log('✓ 数据库连接成功');

    // 连接Redis
    await connectRedis();
    console.log('✓ Redis连接成功');

    // 启动HTTP服务
    app.listen(PORT, () => {
      console.log(`✓ 服务器运行在 http://localhost:${PORT}`);
      console.log(`✓ 环境: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    console.error('✗ 服务器启动失败:', error);
    process.exit(1);
  }
}

startServer();

export default app;