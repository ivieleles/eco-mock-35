# ReciclaTec API Documentation

## Overview

The ReciclaTec API provides a comprehensive suite of endpoints for an environmental recycling platform that connects users, recycling centers, utility companies, and public agents. This platform facilitates efficient waste management and rewards sustainable practices through a points-based system.

## Authentication

The API uses token-based authentication. After a successful login, you'll receive an authentication token that should be included in the header of all subsequent requests:

```
Authorization: Bearer <your_token>
```

## Data Models

### User

Represents a registered user of the platform.

| Field | Type | Description |
|-------|------|-------------|
| cpf | String | User's CPF (Brazilian ID) |
| email | String | User's email address |
| phone | String | User's phone number |
| address | String | User's physical address |
| qrCode | String | Unique QR code for identification |
| points | Number | Accumulated recycling points |
| history | Array | Collection of recycling activities |
| redemptionRequests | Array | Requests for point redemption |

**Relationships:**
- Has many recycling history records
- Has many redemption requests

### CollectionPoint

Represents a location where users can recycle materials.

| Field | Type | Description |
|-------|------|-------------|
| location | Object | Geographic coordinates and address |
| materialsAccepted | Array | Types of materials accepted for recycling |
| distance | Number | Calculated distance from user |

**Relationships:**
- Belongs to a user (if user-created)

### RecyclingCompany

Represents a company that processes recycled materials.

| Field | Type | Description |
|-------|------|-------------|
| name | String | Company name |
| collectedMaterials | Array | Types of materials collected |
| actionsLogged | Array | History of recycling activities |

**Relationships:**
- Has many collected materials

### UtilityCompany

Represents a utility service provider that accepts point redemptions.

| Field | Type | Description |
|-------|------|-------------|
| name | String | Company name |
| redemptionRequests | Array | Point redemption requests |

**Relationships:**
- Has many redemption requests

### FraudReport

Represents a report of suspicious activity on the platform.

| Field | Type | Description |
|-------|------|-------------|
| reportedUserID | ObjectId | ID of the reported user |
| details | String | Description of the suspicious activity |
| status | String | Current status of the report |

**Relationships:**
- Belongs to a user (reporter)
- Associated with admin users

## API Endpoints

### User Authentication

#### `POST /api/auth/register`

Registers a new user and generates a unique QR code.

**Request Body:**
```json
{
  "cpf": "123.456.789-00",
  "email": "user@example.com",
  "phone": "+55 11 98765-4321",
  "address": "Rua Exemplo, 123, São Paulo"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "60d21b4667d0d8992e610c85",
      "cpf": "123.456.789-00",
      "email": "user@example.com",
      "qrCode": "https://reciclatec.com/qr/60d21b4667d0d8992e610c85",
      "points": 0
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### User Profile

#### `GET /api/user/profile`

Fetches user profile information including QR code and points.

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "60d21b4667d0d8992e610c85",
      "cpf": "123.456.789-00",
      "email": "user@example.com",
      "phone": "+55 11 98765-4321",
      "address": "Rua Exemplo, 123, São Paulo",
      "qrCode": "https://reciclatec.com/qr/60d21b4667d0d8992e610c85",
      "points": 150,
      "history": [
        {
          "date": "2023-05-15T14:30:00Z",
          "material": "Plastic",
          "weight": 2.5,
          "pointsEarned": 25,
          "collectionPoint": "Centro de Reciclagem Verde"
        },
        {
          "date": "2023-05-22T10:15:00Z",
          "material": "Paper",
          "weight": 5.0,
          "pointsEarned": 30,
          "collectionPoint": "EcoPonto Central"
        }
      ],
      "redemptionRequests": [
        {
          "id": "60e45c1267d0d8992e610c90",
          "date": "2023-05-25T09:00:00Z",
          "pointsRequested": 50,
          "utilityCompany": "EcoEnergia",
          "status": "approved"
        }
      ]
    }
  }
}
```

### Collection Points

#### `GET /api/collection-points`

Retrieves list of available collection points based on filters.

**Query Parameters:**
- `materialType` (optional): Filter by accepted material type
- `maxDistance` (optional): Maximum distance in kilometers
- `latitude` (required): User's current latitude
- `longitude` (required): User's current longitude

**Response:**
```json
{
  "success": true,
  "data": {
    "collectionPoints": [
      {
        "id": "60d32c5667d0d8992e610c86",
        "location": {
          "coordinates": [-46.6388, -23.5489],
          "address": "Av. Paulista, 1000, São Paulo"
        },
        "materialsAccepted": ["Plastic", "Glass", "Metal", "Paper"],
        "distance": 1.2
      },
      {
        "id": "60d32c6867d0d8992e610c87",
        "location": {
          "coordinates": [-46.6452, -23.5559],
          "address": "Rua Augusta, 500, São Paulo"
        },
        "materialsAccepted": ["Plastic", "Paper"],
        "distance": 2.5
      }
    ]
  }
}
```

### Recycling Activity

#### `POST /api/recycling`

Logs recycling activity by capturing QR code and recording material weight and photo.

**Request Body:**
```json
{
  "qrCode": "https://reciclatec.com/qr/60d21b4667d0d8992e610c85",
  "material": "Plastic",
  "weight": 3.2,
  "photoUrl": "https://storage.reciclatec.com/photos/1234567890.jpg",
  "collectionPointId": "60d32c5667d0d8992e610c86"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Recycling activity logged successfully",
  "data": {
    "activity": {
      "id": "60f45d2867d0d8992e610c95",
      "user": "60d21b4667d0d8992e610c85",
      "date": "2023-06-10T15:45:22Z",
      "material": "Plastic",
      "weight": 3.2,
      "pointsAwarded": 32,
      "collectionPoint": "60d32c5667d0d8992e610c86"
    },
    "userNewPoints": 182
  }
}
```

### Utility Redemption Requests

#### `PATCH /api/utility-requests/approve`

Approves or rejects a redemption request.

**Request Body:**
```json
{
  "requestId": "60e45c1267d0d8992e610c90",
  "action": "approve", // or "reject"
  "notes": "Approved for bill credit"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Redemption request approved",
  "data": {
    "request": {
      "id": "60e45c1267d0d8992e610c90",
      "status": "approved",
      "processingDate": "2023-06-12T10:20:00Z",
      "notes": "Approved for bill credit"
    }
  }
}
```

### Statistics

#### `GET /api/statistics/ranking`

Fetches the monthly user ranking based on points.

**Query Parameters:**
- `month` (optional): Month number (1-12)
- `year` (optional): Year (e.g., 2023)
- `limit` (optional): Number of top users to return

**Response:**
```json
{
  "success": true,
  "data": {
    "month": 6,
    "year": 2023,
    "ranking": [
      {
        "position": 1,
        "user": {
          "id": "60d21b4667d0d8992e610c85",
          "nickname": "EcoChampion"
        },
        "points": 320,
        "co2Saved": 35.4
      },
      {
        "position": 2,
        "user": {
          "id": "60d21b5867d0d8992e610c88",
          "nickname": "GreenWarrior"
        },
        "points": 290,
        "co2Saved": 32.1
      }
    ],
    "totalCO2Saved": 5432.8
  }
}
```

### Community

#### `GET /api/community/posts`

Retrieves community posts and comments.

**Query Parameters:**
- `page` (optional): Page number for pagination
- `limit` (optional): Number of posts per page
- `sort` (optional): Sort order (e.g., "recent", "popular")

**Response:**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "id": "61021c5867d0d8992e610d10",
        "user": {
          "id": "60d21b4667d0d8992e610c85",
          "nickname": "EcoChampion"
        },
        "content": "Just recycled 10kg of plastic today! #SaveThePlanet",
        "createdAt": "2023-06-12T09:30:00Z",
        "likes": 25,
        "comments": [
          {
            "id": "61021d6867d0d8992e610d15",
            "user": {
              "id": "60d21b5867d0d8992e610c88",
              "nickname": "GreenWarrior"
            },
            "content": "Amazing work! Keep it up!",
            "createdAt": "2023-06-12T09:45:00Z"
          }
        ]
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalPosts": 48
    }
  }
}
```

### Admin

#### `GET /api/admin/fraud-prevention`

Lists potential fraud cases for admin review.

**Query Parameters:**
- `status` (optional): Filter by status (e.g., "pending", "investigated", "closed")
- `page` (optional): Page number for pagination
- `limit` (optional): Number of reports per page

**Response:**
```json
{
  "success": true,
  "data": {
    "reports": [
      {
        "id": "6110ab3467d0d8992e610e20",
        "reportedUser": {
          "id": "60f32c6867d0d8992e611c90",
          "cpf": "987.654.321-00",
          "email": "suspect@example.com"
        },
        "details": "Suspicious pattern of recycling activities with identical weights",
        "status": "pending",
        "createdAt": "2023-06-15T14:20:00Z",
        "suspiciousActivities": [
          {
            "id": "60f45d2867d0d8992e612c95",
            "date": "2023-06-10T15:45:22Z",
            "material": "Plastic",
            "weight": 10.0
          },
          {
            "id": "60f45d2867d0d8992e612c96",
            "date": "2023-06-11T15:50:22Z",
            "material": "Plastic",
            "weight": 10.0
          }
        ]
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 2,
      "totalReports": 12
    }
  }
}
```

---

This documentation provides an overview of the ReciclaTec API, including data models and endpoints. For more detailed information or implementation specifics, please contact the development team.