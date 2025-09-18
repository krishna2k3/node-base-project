import express, { Request, Response } from 'express';

const app = express();
const PORT = process.env['PORT'] ?? 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req: Request, res: Response) => {
  console.log(req.body);
  res.json({
    message: 'Hello World!',
    timestamp: new Date().toISOString(),
    status: 'success'
  });
});

app.get('/health', (req: Request, res: Response) => {
  console.log(req.body);
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response) => {
  console.log(req.body);
  console.error('Error:', err.message);
  res.status(500).json({
    message: 'Internal Server Error',
    error: process.env['NODE_ENV'] === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req: Request, res: Response) => {
  console.log(req.body);
  res.status(404).json({
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`🌍 Hello World: http://localhost:${PORT}/`);
});

export default app;
