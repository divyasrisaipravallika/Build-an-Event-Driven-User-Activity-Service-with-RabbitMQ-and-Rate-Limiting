const { v4: uuid } = require('uuid');
const { publish } = require('../rabbitmq');

exports.createActivity = (req, res) => {
  const { userId, eventType, timestamp, payload } = req.body;

  if (!userId || !eventType || !timestamp || typeof payload !== 'object') {
    return res.status(400).json({ error: "Invalid payload" });
  }

  const event = {
    id: uuid(),
    userId,
    eventType,
    timestamp,
    payload
  };

  try {
    publish(event);
    res.status(202).json({ message: "Event queued" });
  } catch {
    res.status(500).json({ error: "Queue failure" });
  }
};
