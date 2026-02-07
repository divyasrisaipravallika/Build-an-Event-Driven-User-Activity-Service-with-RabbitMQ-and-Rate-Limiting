# Event-Driven User Activity Service

## Overview
This project implements an event-driven microservice architecture for tracking user activities. A REST API acts as the ingestion layer that validates incoming requests, applies IP-based rate limiting, and publishes activity events to a RabbitMQ message queue. A separate consumer service asynchronously consumes these events from the queue and persists them into a MongoDB database.

The system demonstrates real-world backend engineering patterns such as asynchronous processing, message queues, rate limiting, containerization, and fault-tolerant service design.

---

## Architecture
API Service → RabbitMQ → Consumer Service → MongoDB

### Components
API Service  
- Built using Node.js and Express.js  
- Validates request payloads  
- Applies IP-based rate limiting  
- Publishes activity events to RabbitMQ  

RabbitMQ  
- Durable queue named `user_activities`  
- Decouples API ingestion from background processing  

Consumer Service  
- Consumes messages asynchronously  
- Uses proper ACK/NACK handling  
- Stores processed events into MongoDB  

MongoDB  
- Persists all processed user activity events  

---

## Tech Stack
- Node.js  
- Express.js  
- RabbitMQ  
- MongoDB  
- Docker  
- Docker Compose  

---

## Project Structure
event-tracker/  
├── api/  
├── consumer/  
├── docker-compose.yml  
├── .env.example  
├── README.md  
└── API_DOCS.md  

---

## Prerequisites
- Docker  
- Docker Compose  

---

## Running the Application
Start all services with a single command:

docker-compose up --build

This command starts:
- API service on port 3000  
- RabbitMQ on ports 5672 and 15672  
- MongoDB on port 27017  
- Consumer service  

---

## API Endpoints

### Health Check
GET /health  

Response:
OK  

---

### Ingest User Activity
POST /api/v1/activities  

Example Request Body:
{
  "userId": "a1b2c3d4",
  "eventType": "user_login",
  "timestamp": "2023-10-27T10:00:00Z",
  "payload": {
    "device": "desktop",
    "browser": "Chrome"
  }
}

Responses:
- 202 Accepted – Event successfully validated and queued  
- 400 Bad Request – Invalid request payload  
- 429 Too Many Requests – Rate limit exceeded  
- 500 Internal Server Error – Queue or server error  

---

## Rate Limiting
IP-based rate limiting is implemented at the API layer.  
Each unique IP address is limited to 50 requests per minute.  
Requests exceeding this limit receive HTTP 429 with a Retry-After header.

---

## RabbitMQ
- Queue Name: user_activities  
- Queue Type: classic  
- Durable queue enabled  
- Proper message acknowledgment implemented in the consumer  

RabbitMQ Management UI:
- URL: http://localhost:15672  
- Username: guest  
- Password: guest  

The RabbitMQ management UI confirms that messages are published and consumed correctly, with zero unacknowledged messages remaining in the queue.

---

## Database
MongoDB is used for data persistence.  
Each stored activity record includes:
- id  
- userId  
- eventType  
- timestamp  
- processedAt  
- payload  

---

## Testing
Basic unit test scaffolding is included for both the API and consumer services.  
End-to-end functionality was verified using Docker Compose and the RabbitMQ Management UI.

---

## Environment Variables
All sensitive and environment-specific configuration values are managed using environment variables.  
Refer to the .env.example file for required configuration values.

---

## Notes
RabbitMQ may log warnings related to deprecated management metrics. These warnings do not impact message delivery, queue durability, or consumer acknowledgments and are safe to ignore in non-production environments.

---

## Conclusion
This project demonstrates a scalable, resilient, and production-inspired backend system using an event-driven architecture. It highlights clean service separation, asynchronous processing, rate limiting, and Docker-based deployment practices commonly used in modern backend systems.
