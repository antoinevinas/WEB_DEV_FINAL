# Friends API - Final Project

A RESTful API for managing friends with authentication using JWT tokens.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## Database

The application uses SQLite and automatically creates a `friends.db` file on first run with the following schema:

- **username** (TEXT, PRIMARY KEY)
- **password** (TEXT, NOT NULL) - Stored as bcrypt hash
- **firstName** (TEXT, NOT NULL)
- **lastName** (TEXT, NOT NULL)

## API Endpoints

### 1. POST /friends/register
Register a new user.

**Request Body:**
```json
{
  "username": "johndoe",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
- `201 Created` - User registered successfully
- `409 Conflict` - Username already exists

### 2. POST /friends/login
Authenticate and receive JWT token.

**Request Body:**
```json
{
  "username": "johndoe",
  "password": "password123"
}
```

**Response:**
- `200 OK` - Returns `{ "token": "..." }`
- `404 Not Found` - User not found
- `401 Unauthorized` - Invalid password

### 3. PUT /friends/edit-profile
Update user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body (any combination of fields):**
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "password": "newpassword"
}
```

**Response:**
- `200 OK` - Profile updated successfully

### 4. GET /friends/view-profile
Get current user's profile (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
- `200 OK` - Returns user profile:
```json
{
  "username": "johndoe",
  "firstName": "John",
  "lastName": "Doe"
}
```

## Bruno Collection

The Bruno collection is located in the `bruno/Friends API/` directory. 

1. Open Bruno API client
2. Import the collection from the `bruno/Friends API/` folder
3. Run requests in order: Register → Login → Edit Profile / View Profile

The Login request automatically saves the token to a variable that is used in subsequent authenticated requests.

