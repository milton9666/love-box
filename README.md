# Proposal API Documentation

## Overview

This backend system is built using Python, Flask, and SQLite to store and retrieve user interaction data for a proposal web application. It captures and persists user decisions when they click either the "yes" button or the "Wait let me think" option.

## Database Structure

### Table: decisions

| Column Name | Data Type | Description |
|-------------|-----------|-------------|
| id | INTEGER | Primary key, auto-incrementing |
| decision_type | TEXT | Type of decision made by the user ("yes", "no", "think") |
| timestamp | DATETIME | Date and time when the decision was recorded |
| user_identifier | TEXT | Optional field to identify the user |
| additional_info | TEXT | Optional field for any additional information |

## API Endpoints

### 1. Record Decision

**URL**: `/api/decisions`

**Method**: `POST`

**Description**: Records a user decision in the database

**Request Body**:

```json
{
  "decision_type": "yes",
  "user_identifier": "fatema_zohurah_mohona",
  "additional_info": "Proposal decision from web application"
}
```

**Request Parameters**:

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| decision_type | String | Yes | Type of decision: "yes", "no", or "think" |
| user_identifier | String | No | Unique identifier for the user |
| additional_info | String | No | Additional information about the decision |

**Response**:

```json
{
  "message": "Decision recorded successfully",
  "decision": {
    "id": 1,
    "decision_type": "yes",
    "timestamp": "2026-01-21T16:45:30",
    "user_identifier": "fatema_zohurah_mohona",
    "additional_info": "Proposal decision from web application"
  }
}
```

**Status Codes**:

- `201 Created`: Decision successfully recorded
- `400 Bad Request`: Invalid request data
- `500 Internal Server Error`: Server error

### 2. Get All Decisions

**URL**: `/api/decisions`

**Method**: `GET`

**Description**: Retrieves all recorded decisions from the database

**Response**:

```json
{
  "decisions": [
    {
      "id": 1,
      "decision_type": "yes",
      "timestamp": "2026-01-21T16:45:30",
      "user_identifier": "fatema_zohurah_mohona",
      "additional_info": "Proposal decision from web application"
    },
    {
      "id": 2,
      "decision_type": "think",
      "timestamp": "2026-01-21T16:46:15",
      "user_identifier": "fatema_zohurah_mohona",
      "additional_info": "Proposal decision from web application"
    }
  ],
  "count": 2
}
```

**Status Codes**:

- `200 OK`: Decisions successfully retrieved
- `500 Internal Server Error`: Server error

### 3. Get Single Decision

**URL**: `/api/decisions/{id}`

**Method**: `GET`

**Description**: Retrieves a specific decision by its ID

**URL Parameters**:

| Parameter | Type | Description |
|-----------|------|-------------|
| id | Integer | ID of the decision to retrieve |

**Response**:

```json
{
  "id": 1,
  "decision_type": "yes",
  "timestamp": "2026-01-21T16:45:30",
  "user_identifier": "fatema_zohurah_mohona",
  "additional_info": "Proposal decision from web application"
}
```

**Status Codes**:

- `200 OK`: Decision successfully retrieved
- `404 Not Found`: Decision not found
- `500 Internal Server Error`: Server error

### 4. Health Check

**URL**: `/api/health`

**Method**: `GET`

**Description**: Checks the health status of the API

**Response**:

```json
{
  "status": "healthy",
  "timestamp": "2026-01-21T16:47:00",
  "service": "Proposal API"
}
```

**Status Codes**:

- `200 OK`: API is healthy

## Setup and Installation

1. Install the required dependencies:

```bash
pip install -r requirements.txt
```

2. Run the Flask application:

```bash
python app.py
```

The API will be available at `http://localhost:5000`

## Security Measures

- CORS is configured to only allow requests from specific origins (http://localhost:8000, http://127.0.0.1:8000)
- Input validation is implemented to ensure only valid decision types are accepted
- Error handling is in place to prevent exposing sensitive information
- SQLite database is used for storage, which is file-based and secure for single-user applications

## Error Handling

The API returns appropriate HTTP status codes and JSON error messages for invalid requests or server errors. Example error response:

```json
{
  "error": "Invalid decision type. Must be one of: ['yes', 'no', 'think']"
}
```

## Integration with Frontend

The frontend application should make POST requests to the `/api/decisions` endpoint when the user makes a decision. The API is configured to accept requests from `http://localhost:8000` and `http://127.0.0.1:8000` to support frontend development.

## Testing

You can test the API endpoints using tools like Postman, curl, or by running the frontend application. The frontend automatically sends requests to the API when the user clicks the proposal buttons.

## Technologies Used

- Python 3
- Flask 2.3.3
- Flask-CORS 4.0.0
- SQLite

## License

MIT
