const express = require('express');
const { metricsMiddleware, metricsHandler } = require('./metrics');

const app = express();
app.use(express.json());
app.use(metricsMiddleware);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'irrigation-service' });
});

app.get('/metrics', metricsHandler);

app.use('/', require('./routes/parcelles'));
app.use('/', require('./routes/arrosages'));

module.exports = app;