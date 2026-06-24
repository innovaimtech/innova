/**
 * This is a API server
 */
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import contactRoutes from './routes/contact.js';
// load env
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
/**
 * API Routes
 */
app.use('/api/contacto', contactRoutes);
/**
 * health
 */
app.use('/api/health', (_req, res) => {
    res.status(200).json({
        success: true,
        message: 'ok',
    });
});
/**
 * error handler middleware
 */
app.use((_error, _req, res, _next) => {
    void _next;
    res.status(500).json({
        success: false,
        mensaje: 'Error interno del servidor',
    });
});
/**
 * 404 handler
 */
app.use((req, res) => {
    res.status(404).json({
        success: false,
        mensaje: 'API no encontrada',
    });
});
export default app;
