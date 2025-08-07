# Full Stack React.js Application

A modern, full-stack web application built with React.js frontend and Express.js backend, featuring authentication, user management, and a beautiful UI.

## 🚀 Features

- **Authentication System**: JWT-based login/register with secure password hashing
- **User Management**: Profile management and user data handling
- **Post System**: Create, read, update, delete posts with like functionality
- **Dashboard**: User dashboard with statistics and quick actions
- **Modern UI**: Beautiful, responsive design with smooth animations
- **RESTful API**: Complete backend API with Express.js
- **Real-time Updates**: Dynamic content updates without page refresh

## 🛠️ Technology Stack

### Frontend
- **React.js** - Modern JavaScript library for building user interfaces
- **React Router** - Client-side routing
- **Axios** - HTTP client for API communication
- **Context API** - State management
- **Vite** - Fast build tool and development server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Development server with auto-restart

## 📁 Project Structure

```
EVM/
├── frontend/                 # React.js frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── context/         # Authentication context
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── package.json
│   └── vite.config.js
├── backend/                  # Express.js backend
│   ├── routes/              # API routes
│   │   ├── auth.js         # Authentication routes
│   │   ├── users.js        # User management routes
│   │   └── api.js          # General API routes
│   ├── server.js           # Main server file
│   ├── package.json
│   └── .env                # Environment variables
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd EVM
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables**
   ```bash
   cd ../backend
   # Create .env file with the following content:
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

3. **Open your browser**
   Navigate to `http://localhost:5173` to see the application

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like a post

### Statistics
- `GET /api/stats` - Get application statistics

## 🎨 Features Overview

### Home Page
- Hero section with call-to-action buttons
- Feature showcase with technology stack
- Responsive design for all devices

### Authentication
- User registration with validation
- Secure login with JWT tokens
- Protected routes for authenticated users

### Dashboard
- User statistics and metrics
- Quick action cards
- Recent activity feed

### Posts
- Create, read, update, delete posts
- Like functionality
- Author information and timestamps
- Responsive post cards

### Profile Management
- View and edit user profile
- Account actions (placeholder for future features)
- Secure profile updates

## 🔧 Development

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Code Structure

The application follows modern React patterns:
- **Functional Components** with hooks
- **Context API** for state management
- **Custom Hooks** for reusable logic
- **Component-based architecture**

## 🚀 Deployment

### Backend Deployment
1. Set environment variables for production
2. Use a process manager like PM2
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to platforms like Vercel, Netlify, or GitHub Pages

## 🔒 Security Features

- **JWT Authentication** with secure token handling
- **Password Hashing** using bcryptjs
- **CORS Configuration** for cross-origin requests
- **Input Validation** on both frontend and backend
- **Error Handling** with proper HTTP status codes

## 🎯 Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] File upload functionality
- [ ] Real-time features with WebSocket
- [ ] Email verification
- [ ] Password reset functionality
- [ ] User roles and permissions
- [ ] Search and filtering
- [ ] Pagination for posts
- [ ] Comments system
- [ ] Social media integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created with ❤️ using React.js and Express.js

---

**Note**: This is a demonstration project. For production use, please implement proper security measures, database integration, and error handling. 