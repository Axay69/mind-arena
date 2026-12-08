import express from 'express';
import http from 'node:http';
import cors from 'cors';
import { Server } from 'socket.io';
import { equationLightsConfig } from '@mind-arena/shared';
import { authRouter } from './routes/auth';
import { registerSocketHandlers } from './socket';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
});

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, games: [equationLightsConfig].filter((g) => g.enabled) });
});

app.use('/api/auth', authRouter);

registerSocketHandlers(io);

const PORT = Number(process.env.PORT ?? 4000);
server.listen(PORT, () => {
  console.log(`Mind Arena backend running on http://localhost:${PORT}`);
});
