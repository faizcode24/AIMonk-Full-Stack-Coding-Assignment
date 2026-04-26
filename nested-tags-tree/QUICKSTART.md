# Quick Start Guide

## Option 1: Using Docker (Recommended)

### Prerequisites
- Docker installed and running
- Docker Compose installed

### Steps

1. **Navigate to project root**
```bash
cd nested-tags-tree
```

2. **Start all services**
```bash
docker-compose up --build
```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

4. **Stop services**
```bash
docker-compose down
```

---

## Option 2: Manual Setup (Windows/macOS/Linux)

### 1. Prerequisites Check
```bash
# Verify installations
node --version      # Should be v14+
npm --version
python --version    # Should be v3.8+
psql --version      # PostgreSQL should be v12+
```

### 2. Database Setup

**Windows:**
```cmd
# Open PowerShell as Administrator
psql -U postgres

# In psql terminal:
CREATE DATABASE nested_tags_db;
\q
```

**macOS/Linux:**
```bash
# Start PostgreSQL
brew services start postgresql
# or
sudo service postgresql start

# Create database
createdb -U postgres nested_tags_db
```

### 3. Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Start backend
python main.py
# or
uvicorn main:app --reload
```

**Backend runs on:** http://localhost:8000

### 4. Frontend Setup (in new terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend
npm start
```

**Frontend runs on:** http://localhost:3000

---

## Option 3: Using VS Code Dev Containers

1. Install "Dev Containers" extension in VS Code
2. Open project in VS Code
3. Press `Ctrl+Shift+P` → "Dev Containers: Reopen in Container"
4. All services will start automatically

---

## First Steps After Setup

### 1. Check Backend Health
```bash
curl http://localhost:8000/health
```

Expected response:
```json
{"status": "ok"}
```

### 2. View API Documentation
Visit: http://localhost:8000/docs

### 3. Create Your First Tree
1. Open http://localhost:3000
2. Click "+ New Tree"
3. Click "+ Add Child" to add children
4. Click on tag name to edit
5. Click "Export & Save" to save to database

### 4. Verify Database
```bash
psql -U postgres -d nested_tags_db

# List tables
\dt

# View all saved trees
SELECT * FROM tag_trees;

# Exit
\q
```

---

## Troubleshooting

### Backend won't start
```bash
# Check if port 8000 is in use
# Windows:
netstat -ano | findstr :8000

# macOS/Linux:
lsof -i :8000

# If in use, kill the process or use different port:
python main.py --port 8001
```

### Frontend won't start
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules
npm install

# Start again
npm start
```

### Database connection error
```bash
# Check PostgreSQL is running
# Windows:
Get-Service postgresql-x64-14

# macOS:
brew services list

# Linux:
sudo service postgresql status

# Test connection
psql -U postgres -d nested_tags_db
```

### CORS errors
- Make sure backend is running on port 8000
- Check that http://localhost:3000 is in CORS_ORIGINS in main.py

---

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/nested_tags_db
API_HOST=0.0.0.0
API_PORT=8000
CORS_ORIGINS=["http://localhost:3000"]
```

### Frontend (.env optional)
```
REACT_APP_API_URL=http://localhost:8000/api
```

---

## Project Structure

```
nested-tags-tree/
├── frontend/                 # React application
│   ├── public/
│   ├── src/
│   │   ├── components/      # TagView component
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── backend/                 # FastAPI application
│   ├── main.py             # API endpoints
│   ├── models.py           # Database models
│   ├── database.py         # Database config
│   ├── schemas.py          # Pydantic schemas
│   └── requirements.txt
├── docker-compose.yml      # Docker setup
└── README.md
```

---

## Next Steps

1. **Read the full README.md** for detailed documentation
2. **Check API docs** at http://localhost:8000/docs
3. **Explore the code** to understand the architecture
4. **Modify and extend** the application as needed
5. **Deploy** using Vercel, Heroku, or your preferred platform

---

## Useful Commands

### Backend
```bash
# Check API health
curl http://localhost:8000/health

# View API documentation
curl http://localhost:8000/docs

# Get all trees
curl http://localhost:8000/api/trees
```

### Frontend
```bash
# Run tests
npm test

# Build for production
npm run build

# Run production build locally
npm install -g serve
serve -s build -l 3000
```

### Database
```bash
# Connect to database
psql -U postgres -d nested_tags_db

# Backup database
pg_dump -U postgres nested_tags_db > backup.sql

# Restore database
psql -U postgres nested_tags_db < backup.sql
```

---

**You're all set! 🚀 Start building your nested tag trees!**
