const express = require('express');
const os = require('os');
const path = require('path');
const client = require('prom-client');

const app = express();
const PORT = process.env.PORT || 3000;
const APP_VERSION = process.env.APP_VERSION || 'v1.0';
const APP_ENV = process.env.APP_ENV || 'production';
const WELCOME_MESSAGE = process.env.WELCOME_MESSAGE || 'Vote for your favorite pet!';

// Prometheus metrics setup
const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequestsTotal = new client.Counter({
  name: 'cats_vs_dogs_http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register],
});

const votesTotal = new client.Counter({
  name: 'cats_vs_dogs_votes_total',
  help: 'Total votes cast for cats and dogs',
  labelNames: ['pet'],
  registers: [register],
});

const votes = { cats: 0, dogs: 0 };
let isHealthy = true;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Request metrics middleware
app.use((req, res, next) => {
  res.on('finish', () => {
    httpRequestsTotal.inc({
      method: req.method,
      route: req.path,
      status_code: res.statusCode,
    });
  });
  next();
});

app.get('/healthz', (req, res) => {
  if (!isHealthy) {
    return res.status(503).json({ status: 'unhealthy', version: APP_VERSION });
  }
  return res.status(200).json({ status: 'ok', version: APP_VERSION, pod: os.hostname() });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.get('/api/stats', (req, res) => {
  res.json({
    votes,
    version: APP_VERSION,
    environment: APP_ENV,
    welcomeMessage: WELCOME_MESSAGE,
    pod: os.hostname(),
  });
});

app.post('/api/vote', (req, res) => {
  const { pet } = req.body;
  if (pet !== 'cats' && pet !== 'dogs') {
    return res.status(400).json({ error: 'Invalid pet. Choose "cats" or "dogs".' });
  }
  votes[pet] += 1;
  votesTotal.inc({ pet });
  return res.json({ votes, version: APP_VERSION, pod: os.hostname() });
});

// Endpoints to simulate failure/CPU load for Q2.b monitoring & alerting demo
app.post('/api/simulate/unhealthy', (req, res) => {
  isHealthy = false;
  res.json({ status: 'Application marked unhealthy for alert testing' });
});

app.post('/api/simulate/healthy', (req, res) => {
  isHealthy = true;
  res.json({ status: 'Application restored to healthy' });
});

app.get('/api/simulate/cpu', (req, res) => {
  const durationMs = Math.min(parseInt(req.query.ms || '2000', 10), 10000);
  const end = Date.now() + durationMs;
  while (Date.now() < end) {
    Math.sqrt(Math.random() * 1e9);
  }
  res.json({ status: 'CPU burst completed', durationMs });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Cats vs Dogs (${APP_VERSION}) listening on port ${PORT}`);
  });
}

module.exports = app;
