const amqp = require('amqplib');

let channel = null;

async function connectRabbit(retries = 10) {
  try {
    const conn = await amqp.connect(process.env.RABBITMQ_URL);
    channel = await conn.createChannel();
    await channel.assertQueue('user_activities', { durable: true });
    console.log('RabbitMQ connected');
  } catch (err) {
    console.error('RabbitMQ connection failed, retrying...', err.message);
    if (retries > 0) {
      setTimeout(() => connectRabbit(retries - 1), 3000);
    }
  }
}

function publish(message) {
  if (!channel) {
    throw new Error('RabbitMQ not ready');
  }
  channel.sendToQueue(
    'user_activities',
    Buffer.from(JSON.stringify(message)),
    { persistent: true }
  );
}

module.exports = { connectRabbit, publish };
