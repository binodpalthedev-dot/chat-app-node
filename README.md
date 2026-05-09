# Chat App Backend

A real-time chat application backend built with Node.js, Express.js, and Socket.IO.

## Features

- **Real-time Messaging** - Instant messaging using WebSocket (Socket.IO)
- **User Authentication** - JWT-based authentication system
- **Secure Passwords** - Password hashing with bcrypt
- **MongoDB Database** - Persistent data storage
- **CORS Support** - Cross-origin requests enabled
- **Cookie Management** - Secure cookie handling
- **Scalable Architecture** - Ready for production deployment

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js v5.2.1
- **Real-time Communication:** Socket.IO v4.8.3
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt v6.0.0
- **Security:** CORS, Cookie Parser
- **Environment:** dotenv
- **Development:** Nodemon

## Prerequisitess

Before running this project, make sure you have:

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud - MongoDB Atlas)
- Git

## Installation

1. **Clone the repository:**
```bash
git clone https://github.com/binodpalthedev-dot/chat-app-node.git
cd chat-app-node
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create a `.env` file in the root directory:**
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chat-app
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

## Running the Project

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## Project Structure

```
chat-app-backend/
├── config/           # Configuration files
├── middleware/       # Custom middleware (auth, validation)
├── models/          # MongoDB models (User, Message, Room)
├── routes/          # API routes
├── services/        # Business logic
├── socket/          # Socket.IO event handlers
├── store/           # Data store/cache
├── .env             # Environment variables
├── .gitignore       # Git ignore file
├── index.js         # Entry point
├── package.json     # Dependencies
└── README.md        # Documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user (Auth required)

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user (Auth required)

### Messages
- `GET /api/messages` - Get all messages
- `GET /api/messages/:roomId` - Get messages by room
- `POST /api/messages` - Send message (Auth required)
- `DELETE /api/messages/:id` - Delete message (Auth required)

### Rooms/Conversations
- `GET /api/rooms` - Get all rooms
- `POST /api/rooms` - Create new room (Auth required)
- `DELETE /api/rooms/:id` - Delete room (Auth required)

## Socket.IO Events

### Client Events (Emit)
- `connect` - Connect to socket server
- `join_room` - Join a chat room
- `send_message` - Send a message
- `typing` - User is typing
- `stop_typing` - User stopped typing
- `disconnect` - Disconnect from server

### Server Events (Receive)
- `message` - New message received
- `user_joined` - User joined the room
- `user_left` - User left the room
- `user_typing` - Someone is typing
- `online_users` - List of online users

## Environment Variables

```
PORT              - Server port (default: 5000)
MONGODB_URI       - MongoDB connection string
JWT_SECRET        - Secret key for JWT tokens
NODE_ENV          - Environment (development/production)
```

## Dependencies Overview

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^5.2.1 | Web framework |
| socket.io | ^4.8.3 | Real-time communication |
| mongoose | ^9.4.1 | MongoDB ODM |
| jsonwebtoken | ^9.0.3 | JWT authentication |
| bcrypt | ^6.0.0 | Password hashing |
| cors | ^2.8.6 | Cross-origin requests |
| cookie-parser | ^1.4.7 | Cookie management |
| dotenv | ^17.4.2 | Environment variables |
| nodemon | ^3.1.14 | Development auto-reload |

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`

3. Start the server:
```bash
npm run dev
```

4. Server will run on `http://localhost:5000`

## Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- CORS protection
- Secure cookie handling
- Environment variable protection
- Input validation

## Example Client Usage

```javascript
// Connect to socket server
const socket = io('http://localhost:5000');

// Join a room
socket.emit('join_room', { roomId: 'room123', userId: 'user123' });

// Send a message
socket.emit('send_message', { 
  roomId: 'room123', 
  message: 'Hello!',
  userId: 'user123'
});

// Listen for new messages
socket.on('message', (data) => {
  console.log('New message:', data);
});

// Listen for typing indicator
socket.on('user_typing', (data) => {
  console.log(data.user, ' is typing...');
});
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add YourFeature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact & Support

**Author:** Binod Pal  
**Email:** binodpalthedev@gmail.com  
**GitHub:** [@binodpalthedev-dot](https://github.com/binodpalthedev-dot)

For issues or support, please open an issue on GitHub.

---

Made with ❤️ by Binod Pal