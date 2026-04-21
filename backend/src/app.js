import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors'; // 🔥 ADD THIS
import authRouter from './routes/auth.routes.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 🔥 CORS FIX (MOST IMPORTANT)
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"], // allow both frontend ports
  credentials: true
}));

// static images
app.use("/uploads", express.static("uploads"));

// routes
app.use('/api/auth', authRouter);

export default app;