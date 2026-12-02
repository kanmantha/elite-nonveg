import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { migrate } from './db/index.js';
import authRoutes from './routes/auth.js';
import erpRoutes from './routes/erp.js';
import accountingRoutes from './routes/accounting.js';
import approvalsRoutes from './routes/approvals.js';
import integrationRoutes from './routes/integrations.js';
import { errorHandler } from './utils/http.js';

migrate();
const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
app.use(express.json({ limit: '2mb' }));

app.get('/api/health', (_req,res)=>res.json({ ok:true, service:'elite-nonveg-server', time:new Date().toISOString() }));
app.use('/api/auth', authRoutes);
app.use('/api/erp', erpRoutes);
app.use('/api/accounting', accountingRoutes);
app.use('/api/approvals', approvalsRoutes);
app.use('/api/integrations', integrationRoutes);
app.use(errorHandler);

const port = Number(process.env.PORT || 4000);
app.listen(port, ()=>console.log(`ERP server listening on ${port}`));
