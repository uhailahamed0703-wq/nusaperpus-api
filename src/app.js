
import express from 'express';
import bookRoutes from './routes/book.routes.js';
import memberRoutes from './routes/member.routes.js';
import loanRoutes from './routes/loan.routes.js';
import { errorHandler } from './middlewares/error.js';

export const app = express();

app.use(express.json());

// Book API
app.use('/api/books', bookRoutes);

// Member API
app.use('/api/members', memberRoutes);

// Loan API
app.use('/api/loans', loanRoutes);

// Route not found
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
  });
});

// Global error handler
app.use(errorHandler);
