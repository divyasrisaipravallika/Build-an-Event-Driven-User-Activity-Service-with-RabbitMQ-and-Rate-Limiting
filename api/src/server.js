const express = require('express');
const routes = require('./routes/activityRoutes');
const { connectRabbit } = require('./rabbitmq');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.send('OK'));
app.use('/api/v1', routes);

// 🔥 Always start API
app.listen(3000, () => {
  console.log('API running on port 3000');
});

// 🔁 Retry RabbitMQ in background
connectRabbit();
