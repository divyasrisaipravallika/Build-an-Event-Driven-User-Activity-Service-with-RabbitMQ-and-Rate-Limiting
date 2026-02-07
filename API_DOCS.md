# API Documentation

## Base URL
http://localhost:3000

---

## Health Check

### GET /health

Description:
Checks whether the API service is running.

Response:
200 OK

Example Response:
OK

---

## Ingest User Activity

### POST /api/v1/activities

Description:
Accepts a user activity event, validates the request payload, applies rate limiting, and publishes the event to RabbitMQ for asynchronous processing by the consumer service.

---

### Request Body Fields

| Field      | Type            | Required | Description |
|-----------|-----------------|----------|-------------|
| userId    | string          | Yes      | Unique identifier of the user |
| eventType | string          | Yes      | Type of activity (e.g., user_login) |
| timestamp | ISO-8601 string | Yes      | Timestamp of the event |
| payload   | JSON object     | Yes      | Additional event data |

---

### Example Request

```json
{
  "userId": "a1b2c3d4",
  "eventType": "user_login",
  "timestamp": "2023-10-27T10:00:00Z",
  "payload": {
    "device": "desktop",
    "browser": "Chrome"
  }
}
