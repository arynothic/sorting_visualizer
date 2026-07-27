import express from 'express';
import cors from 'cors';
import historyRouter from './routes/history.js';
import customArraysRouter from './routes/customArrays.js';

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ----------------------------------------------------------
app.use(cors());
app.use(express.json());

// Tiny request logger — keeps dependencies minimal (no morgan).
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// --- Health check --------------------------------------------------------
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'sorting-visualizer-api',
    time: new Date().toISOString(),
  });
});

// --- Routes --------------------------------------------------------------
app.use('/api/history', historyRouter);
app.use('/api/custom-arrays', customArraysRouter);

// --- 404 for unknown /api routes ----------------------------------------
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found.' });
});

// --- Centralised error handler ------------------------------------------
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  // express.json() throws SyntaxError on malformed JSON bodies.
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'Malformed JSON body.' });
  }
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`\n  Sorting Visualizer API running on http://localhost:${PORT}\n`);
});
