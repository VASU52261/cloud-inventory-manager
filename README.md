# Cloud Inventory Manager

A cloud-based inventory management system built with Node.js, Express, and Supabase.

## Tech Stack
Backend: Node.js, Express.js
Database: Supabase (PostgreSQL)
Frontend: HTML, CSS, JavaScript

## Getting Started

### Install dependencies
npm install

### Set up environment variables
Create a .env file:
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key

### Run the server
node server.js

### Open frontend
Open frontend/index.html in your browser

## API Endpoints
GET    /api/items       - Get all items
POST   /api/items       - Add new item
PUT    /api/items/:id   - Update item
DELETE /api/items/:id   - Delete item
