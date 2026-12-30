# AMUTHA WELLNESS SANCTUARY – January 2027 Content Dashboard

A complete, professional, responsive website for AMUTHA WELLNESS SANCTUARY to manage and display its January 2027 social media content.

## Features

### Public Content Page (`/`)
- 31 daily content cards for January 2027
- Clean responsive grid layout
- Day detail view with Heading, Content, Caption, and Hashtags
- Copy-to-clipboard functionality for each field and all content
- Premium wellness-inspired design

### Private Admin Dashboard (`/admin`)
- Secure login with JWT authentication
- Edit all 31 days of content
- Five editable fields: Heading, Content, Caption, Hashtags, Poster Design Prompt
- Copy functionality for individual fields and all content
- Real-time database updates
- Poster Design Prompt remains private (admin-only)

## Design

### Color Palette
- Soft White: #FAFAF7
- Light Lavender: #EAE3F3
- Sage Green: #DCE8DF
- Soft Gold: #C5A66A
- Charcoal: #34343A
- Light Grey: #F3F3F0

### Typography
- Elegant serif font (Playfair Display) for headings
- Clean sans-serif font (Inter) for body content

## Tech Stack

### Frontend
- React 18
- React Router DOM
- TailwindCSS
- Axios
- Lucide React (icons)
- Vite

### Backend
- Express.js
- SQLite (better-sqlite3)
- JWT Authentication
- bcryptjs for password hashing
- CORS

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Install all dependencies:
```bash
npm run install-all
```

2. Seed the database with January 2027 content:
```bash
cd server
node seed.js
cd ..
```

3. Start the development servers:
```bash
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Default Admin Credentials

- **Username:** admin
- **Password:** admin123

⚠️ **Important:** Change these credentials in `server/.env` before deploying to production.

## Environment Variables

Edit `server/.env` to configure:

```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

## Project Structure

```
post/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── PublicPage.jsx      # Public content calendar
│   │   │   ├── DayDetail.jsx       # Day detail view
│   │   │   ├── AdminLogin.jsx      # Admin login page
│   │   │   └── AdminDashboard.jsx  # Admin dashboard
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── server/                # Express backend
│   ├── server.js          # Main server file
│   ├── seed.js            # Database seeder
│   ├── package.json
│   ├── .env               # Environment variables
│   └── wellness.db        # SQLite database (created after seeding)
└── package.json           # Root package.json
```

## API Endpoints

### Public Routes
- `GET /api/content` - Get all content (without poster_prompt)
- `GET /api/content/:day` - Get single day content (without poster_prompt)

### Admin Routes (Requires Authentication)
- `POST /api/login` - Admin login
- `GET /api/admin/content` - Get all content (with poster_prompt)
- `GET /api/admin/content/:day` - Get single day content (with poster_prompt)
- `PUT /api/admin/content/:day` - Update content

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected admin routes
- Poster Design Prompt never exposed to public API
- CORS enabled for development

## Building for Production

1. Build the frontend:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Deployment Notes

1. Change the `JWT_SECRET` in `server/.env` to a strong, random string
2. Update admin credentials in `server/.env`
3. Use a production-grade database for large-scale deployments
4. Enable HTTPS in production
5. Configure proper CORS settings for your domain

## License

© 2027 Amutha Wellness Sanctuary. All rights reserved.
