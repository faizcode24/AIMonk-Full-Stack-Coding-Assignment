# Nested Tags Tree Application

A full-stack web application for creating, managing, and visualizing nested tag hierarchies. Built with React (frontend), FastAPI (backend), and PostgreSQL (database).

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
  - [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Usage Guide](#usage-guide)
- [Architecture](#architecture)
- [Database Schema](#database-schema)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Features

✅ **Create and Manage Nested Tags**
- Recursively create nested tag hierarchies
- Each tag can have either children or data, but not both
- Visual tree representation with collapsible nodes

✅ **Tag Operations**
- Add child tags to any parent tag
- Edit tag names by clicking on them
- Edit tag data with input fields
- Delete tags
- Collapse/expand tags to manage view

✅ **Data Persistence**
- Save tree hierarchies to PostgreSQL database
- Load previously saved trees
- Update existing trees
- Delete tree records

✅ **Export Functionality**
- Export current tree as JSON
- Only includes name, children, and data properties
- Automatically saves to database on export

✅ **Responsive Design**
- Mobile-friendly interface
- Clean, intuitive UI
- Visual feedback for interactions

## Project Structure

```
nested-tags-tree/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── TagView.js
│   │   │   └── TagView.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── requirements.txt
│   └── .env.example
├── .gitignore
└── README.md
```

## Prerequisites

### Required Software

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download](https://www.python.org/)
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/)

### Verify Installation

```bash
node --version
npm --version
python --version
pip --version
psql --version
```

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd nested-tags-tree
```

### 2. Database Setup

#### Option A: Create Database Using PostgreSQL CLI

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE nested_tags_db;

# Create user (if not exists)
CREATE USER postgres WITH PASSWORD 'postgres';

# Grant privileges
ALTER ROLE postgres CREATEDB;

# Exit psql
\q
```

#### Option B: Create Database Using pgAdmin

1. Open pgAdmin
2. Right-click on "Databases" → Create → Database
3. Name: `nested_tags_db`
4. Owner: `postgres`
5. Click "Save"

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file from example
cp .env.example .env

# Edit .env with your database credentials
# DATABASE_URL=postgresql://postgres:postgres@localhost:5432/nested_tags_db
```

### 4. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
# REACT_APP_API_URL=http://localhost:8000/api
```

## Running the Application

### Start Backend Server

```bash
cd backend

# Activate virtual environment (if not already active)
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate  # Windows

# Run the server
python main.py
# or
uvicorn main:app --reload
```

The backend will be available at: `http://localhost:8000`
API docs available at: `http://localhost:8000/docs`

### Start Frontend Server

In a new terminal:

```bash
cd frontend

# Install dependencies (if not already done)
npm install

# Start development server
npm start
```

The frontend will open at: `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:8000/api
```

### Endpoints

#### 1. Get All Trees
```http
GET /api/trees
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "root",
    "children": [...],
    "created_at": "2024-01-15T10:30:00",
    "updated_at": "2024-01-15T10:30:00"
  }
]
```

#### 2. Create Tree
```http
POST /api/trees
Content-Type: application/json

{
  "name": "root",
  "children": [
    {
      "name": "child1",
      "children": [
        {"name": "child1-child1", "data": "c1-c1 Hello"}
      ]
    }
  ]
}
```

**Response:**
```json
{
  "id": 1,
  "name": "root",
  "children": [...],
  "created_at": "2024-01-15T10:30:00"
}
```

#### 3. Get Single Tree
```http
GET /api/trees/{tree_id}
```

#### 4. Update Tree
```http
PUT /api/trees/{tree_id}
Content-Type: application/json

{
  "name": "root",
  "children": [...]
}
```

#### 5. Delete Tree
```http
DELETE /api/trees/{tree_id}
```

**Response:**
```json
{
  "message": "Tree deleted successfully",
  "id": 1
}
```

## Usage Guide

### Creating a New Tree

1. Click **"+ New Tree"** button in the header
2. A new tree will appear on the page with a default root node
3. Start building your hierarchy

### Adding Children to a Tag

1. Click **"+ Add Child"** button on any tag
2. If the tag had data, it will be replaced with a child
3. A new child with name "New Child" and data "Data" will be created
4. The parent will auto-expand to show the new child

### Editing Tag Names

1. Click on the tag name (blue text in the header)
2. An input field will appear
3. Type the new name
4. Press **Enter** to save or **Escape** to cancel

### Editing Tag Data

1. Look for the "Data:" field under a tag
2. Edit the text in the input field
3. Changes are saved automatically

### Collapsing/Expanding Tags

1. Click the **"v"** or **">"** button at the left of the tag header
2. "v" indicates expanded, ">" indicates collapsed
3. All nested content will be hidden when collapsed

### Deleting Tags

1. Hover over a tag to see the **"✕"** button (appears on child tags)
2. Click to delete the tag
3. Confirm the deletion

### Exporting and Saving

1. Click **"Export & Save"** button
2. The tree will be exported as JSON (check browser console)
3. The tree will be saved to the database:
   - **New tree:** Creates a new record with an ID
   - **Existing tree:** Updates the existing record
4. A confirmation message will appear

## Architecture

### Frontend Architecture

- **React 18** - UI framework
- **Axios** - HTTP client for API calls
- **Component-based design** - Recursive TagView component
- **CSS** - Custom styling with responsive design

### Backend Architecture

- **FastAPI** - Modern, fast web framework
- **SQLAlchemy** - ORM for database operations
- **Pydantic** - Data validation
- **CORS** - Cross-origin resource sharing enabled

### Data Flow

```
Frontend (React)
    ↓
API Calls (Axios)
    ↓
Backend (FastAPI)
    ↓
Database (PostgreSQL)
```

## Database Schema

### tag_trees Table

```sql
CREATE TABLE tag_trees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  tree_data JSON NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### Data Structure

```json
{
  "name": "root",
  "children": [
    {
      "name": "child1",
      "children": [
        {"name": "child1-child1", "data": "c1-c1 Hello"}
      ]
    },
    {
      "name": "child2",
      "data": "c2 World"
    }
  ]
}
```

**Properties:**
- `name` (string): Tag identifier
- `children` (array, optional): Array of child tags
- `data` (string, optional): Text content (mutually exclusive with children)

## Deployment

### Deploy Backend to Heroku

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create Heroku app
heroku create your-app-name

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set DATABASE_URL=your_database_url

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy Frontend to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend
cd frontend

# Deploy
vercel

# Update environment variable to point to deployed backend
# Set REACT_APP_API_URL in Vercel dashboard
```

### Deploy Frontend to Netlify

```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=build
```

## Troubleshooting

### Backend Issues

#### Port 8000 Already in Use
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8000
kill -9 <PID>
```

#### Database Connection Error
```
Error: could not connect to server: Connection refused

Solution:
1. Ensure PostgreSQL is running
2. Check DATABASE_URL in .env
3. Verify database exists: psql -l
4. Check credentials are correct
```

#### Module Not Found
```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Frontend Issues

#### Port 3000 Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

#### CORS Error
- Ensure backend CORS middleware is configured
- Check that frontend URL is in CORS_ORIGINS list
- Verify API_BASE_URL in frontend code

#### npm Dependencies Issues
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules

# Reinstall
npm install
```

### Database Issues

#### Create Fresh Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Drop existing database
DROP DATABASE IF EXISTS nested_tags_db;

# Create new database
CREATE DATABASE nested_tags_db;

# Exit
\q
```

#### Check Database Contents
```bash
psql -U postgres -d nested_tags_db

# List tables
\dt

# View all trees
SELECT * FROM tag_trees;

# Exit
\q
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit changes (`git commit -m 'Add YourFeature'`)
4. Push to branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
1. Check the Troubleshooting section above
2. Review API documentation at `http://localhost:8000/docs`
3. Check browser console for errors
4. Review backend logs

## Future Enhancements

- [ ] Real-time collaboration
- [ ] Undo/Redo functionality
- [ ] Import from JSON
- [ ] Drag and drop reordering
- [ ] Search and filter
- [ ] User authentication
- [ ] Advanced permission system
- [ ] Tree history/versioning

---

**Happy Tag Organizing! 🏷️**
