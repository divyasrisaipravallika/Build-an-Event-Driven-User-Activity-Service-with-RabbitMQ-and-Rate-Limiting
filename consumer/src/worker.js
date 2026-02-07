const amqp = require('amqplib');
const mongoose = require('mongoose');
const Activity = require('./models/activity');

async function start(retries = 10) {
  try {
    await mongoose.connect(process.env.DATABASE_URL);

    const conn = await amqp.connect(process.env.RABBITMQ_URL);
    const ch = await conn.createChannel();
    await ch.assertQueue('user_activities', { durable: true });

    console.log('Consumer connected');

    ch.consume('user_activities', async msg => {
      try {
        const data = JSON.parse(msg.content.toString());
        await Activity.create(data);
        ch.ack(msg);
      } catch {
        ch.nack(msg, false, true);
      }
    });
  } catch (err) {
    console.error('Consumer startup failed, retrying...', err.message);
    if (retries > 0) {
      setTimeout(() => start(retries - 1), 3000);
    }
  }
}

start();
