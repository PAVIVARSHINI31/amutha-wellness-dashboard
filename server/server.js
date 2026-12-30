import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// File paths
const usersFile = path.join(__dirname, 'data', 'users.json');
const contentFile = path.join(__dirname, 'data', 'content.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize data files
const initData = () => {
  // Initialize users file
  if (!fs.existsSync(usersFile)) {
    const hashedPassword = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10);
    const users = [
      { id: 1, username: process.env.ADMIN_USERNAME || 'admin', password: hashedPassword }
    ];
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
    console.log('Default admin user created');
  }

  // Initialize content file
  if (!fs.existsSync(contentFile)) {
    fs.writeFileSync(contentFile, JSON.stringify([], null, 2));
  }
};

initData();

// Helper functions
const readUsers = () => {
  const data = fs.readFileSync(usersFile, 'utf8');
  return JSON.parse(data);
};

const writeUsers = (users) => {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

const readContent = () => {
  const data = fs.readFileSync(contentFile, 'utf8');
  return JSON.parse(data);
};

const writeContent = (content) => {
  fs.writeFileSync(contentFile, JSON.stringify(content, null, 2));
};

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access denied' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  const users = readUsers();
  const user = users.find(u => u.username === username);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const validPassword = bcrypt.compareSync(password, user.password);

  if (!validPassword) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, username: user.username });
});

// Get all content (public - without poster_prompt)
app.get('/api/content', (req, res) => {
  const content = readContent();
  const publicContent = content.map(item => ({
    id: item.id,
    day_number: item.day_number,
    date: item.date,
    heading: item.heading,
    content: item.content,
    caption: item.caption,
    hashtags: item.hashtags
  })).sort((a, b) => a.day_number - b.day_number);
  res.json(publicContent);
});

// Get single day content (public - without poster_prompt)
app.get('/api/content/:day', (req, res) => {
  const { day } = req.params;
  const content = readContent();
  const item = content.find(c => c.day_number === parseInt(day));

  if (!item) {
    return res.status(404).json({ error: 'Content not found' });
  }

  const publicContent = {
    id: item.id,
    day_number: item.day_number,
    date: item.date,
    heading: item.heading,
    content: item.content,
    caption: item.caption,
    hashtags: item.hashtags
  };

  res.json(publicContent);
});

// Get all content with poster_prompt (admin only)
app.get('/api/admin/content', authenticateToken, (req, res) => {
  const content = readContent();
  const sortedContent = content.sort((a, b) => a.day_number - b.day_number);
  res.json(sortedContent);
});

// Get single day content with poster_prompt (admin only)
app.get('/api/admin/content/:day', authenticateToken, (req, res) => {
  const { day } = req.params;
  const content = readContent();
  const item = content.find(c => c.day_number === parseInt(day));

  if (!item) {
    return res.status(404).json({ error: 'Content not found' });
  }

  res.json(item);
});

// Update content (admin only)
app.put('/api/admin/content/:day', authenticateToken, (req, res) => {
  const { day } = req.params;
  const { heading, content, caption, hashtags, poster_prompt } = req.body;

  const allContent = readContent();
  const index = allContent.findIndex(c => c.day_number === parseInt(day));

  if (index === -1) {
    return res.status(404).json({ error: 'Content not found' });
  }

  allContent[index] = {
    ...allContent[index],
    heading,
    content,
    caption,
    hashtags,
    poster_prompt,
    updated_at: new Date().toISOString()
  };

  writeContent(allContent);
  res.json({ message: 'Content updated successfully' });
});

const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
