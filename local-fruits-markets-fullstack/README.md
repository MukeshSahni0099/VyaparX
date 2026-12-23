# Local Fruits Markets

A full-stack marketplace for local fruit shops and customers.

## Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express + MongoDB + JWT
- File uploads: Multer (local uploads)
- Notifications: react-hot-toast

## Features
- Exactly 2 roles: `customer` and `shop_owner`
- JWT authentication
- Role-based dashboards and protected routes
- Shop profile management
- Fruit CRUD with image upload
- Search, filter, pagination
- Cart and checkout
- Order history for customers
- Order tracking for shop owners
- Best-selling fruits calculated from orders
- Seed data included

## Folder structure

```txt
local-fruits-markets-fullstack/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      seeds/
      uploads/
      utils/
    .env.example
    package.json
  frontend/
    src/
      components/
      context/
      layouts/
      pages/
      services/
      utils/
    .env.example
    package.json
```

## Quick start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm run seed
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Default seed accounts

### Customer
- Email: `customer@example.com`
- Password: `Password123`

### Shop Owner
- Email: `owner@example.com`
- Password: `Password123`

## Environment variables

### backend/.env
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/local-fruits-markets
JWT_SECRET=replace_this_with_a_long_secret
CLIENT_URL=http://localhost:5173
```

### frontend/.env
```env
VITE_API_URL=http://localhost:5000/api
VITE_UPLOADS_URL=http://localhost:5000
```

## Notes
- Uploaded images are stored in `backend/src/uploads`.
- This project is structured for production-style growth, but remains easy to learn.
- For deployment, move uploads to Cloudinary/S3 and use a production MongoDB instance.
