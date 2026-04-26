# Nested Tags Tree - Complete Installation Guide

## 📦 What's Included in the ZIP

```
nested-tags-tree/
├── frontend/                    # React application
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── TagView.js      # Main tag component
│   │   │   └── TagView.css
│   │   ├── App.js              # Main app component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── Dockerfile
│   └── .env.example
├── backend/                     # FastAPI backend
│   ├── main.py                 # API endpoints
│   ├── database.py             # Database config
│   ├── models.py               # SQLAlchemy models
│   ├── schemas.py              # Pydantic schemas
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions CI/CD
├── docker-compose.yml          # Docker setup
├── .gitignore
├── README.md                   # Full documentation
├── QUICKSTART.md              # Quick start guide
└── INSTALLATION.md            # This file
```

## 🚀 Installation Methods

### Method 1: Docker (Fastest & Recommended)

**Prerequisites:**
- Docker Desktop installed and running ([Download](https://www.docker.com/products/docker-desktop))

**Steps:**

1. **Extract the ZIP file**
```bash
unzip nested-tags-tree.zip
cd nested-tags-tree
```

2. **Start all services**
```bash
docker-compose up --build
```

Wait for the output showing:
```
backend_1   | INFO:     Application startup complete
frontend_1  | npm notice
```

3. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

4. **Stop services**
```bash
docker-compose down
```

5. **Restart services (without rebuilding)**
```bash
docker-compose up
```

---

### Method 2: Manual Setup (Windows)

**Prerequisites:**
1. **Node.js** - [Download v18+](https://nodejs.org/)
2. **Python** - [Download v3.8+](https://www.python.org/)
3. **PostgreSQL** - [Download v12+](https://www.postgresql.org/)

**Step-by-step:**

#### Step 1: Extract and Navigate
```cmd
# Extract the ZIP
# Navigate to folder in File Explorer or:
cd nested-tags-tree
```

#### Step 2: Set up Database

Open PowerShell as Administrator:
```powershell
# Start PostgreSQL service
Get-Service postgresql-x64-14 | Start-Service

# Connect to PostgreSQL
psql -U postgres

# In psql terminal, create database:
CREATE DATABASE nested_tags_db;

# Exit psql
\q
```

#### Step 3: Set up Backend

```cmd
# Open Command Prompt/PowerShell
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env from example
copy .env.example .env

# Edit .env if needed
# notepad .env

# Start backend
python main.py
```

Terminal should show:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

#### Step 4: Set up Frontend (New Terminal)

```cmd
# Open new Command Prompt/PowerShell
cd frontend

# Install dependencies
npm install

# Start frontend
npm start
```

Browser should automatically open http://localhost:3000

---

### Method 3: Manual Setup (macOS)

**Prerequisites:**
1. **Node.js** - [Download v18+](https://nodejs.org/)
2. **Python** - [Download v3.8+](https://www.python.org/) or use Homebrew:
```bash
brew install python@3.11
```
3. **PostgreSQL** - [Download v12+](https://www.postgresql.org/) or use Homebrew:
```bash
brew install postgresql@15
```

**Step-by-step:**

#### Step 1: Extract and Navigate
```bash
unzip nested-tags-tree.zip
cd nested-tags-tree
```

#### Step 2: Set up Database

```bash
# Start PostgreSQL
brew services start postgresql@15

# Create database
createdb -U postgres nested_tags_db

# Test connection
psql -U postgres -d nested_tags_db -c "SELECT 1"
```

#### Step 3: Set up Backend

```bash
# Navigate to backend
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env from example
cp .env.example .env

# Start backend
python main.py
```

#### Step 4: Set up Frontend (New Terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend
npm start
```

---

### Method 4: Manual Setup (Linux - Ubuntu/Debian)

**Prerequisites:**
```bash
# Update system
sudo apt update
sudo apt upgrade

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install Python
sudo apt install -y python3 python3-pip python3-venv

# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Start PostgreSQL
sudo systemctl start postgresql
```

**Step-by-step:**

#### Step 1: Extract
```bash
unzip nested-tags-tree.zip
cd nested-tags-tree
```

#### Step 2: Database Setup

```bash
# Switch to postgres user
sudo -u postgres psql

# In psql:
CREATE DATABASE nested_tags_db;
\q
```

#### Step 3: Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv

# Activate
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env
cp .env.example .env

# Start
python main.py
```

#### Step 4: Frontend Setup (New Terminal)

```bash
cd frontend

npm install

npm start
```

---

## ✅ Verification Checklist

After installation, verify everything works:

### Backend Health Check

```bash
# Terminal/PowerShell
curl http://localhost:8000/health

# Expected response:
# {"status":"ok"}
```

### API Documentation

Visit: http://localhost:8000/docs

You should see Swagger UI with all API endpoints.

### Frontend Check

Visit: http://localhost:3000

You should see the "Nested Tags Tree Manager" page with a "+ New Tree" button.

### Database Check

```bash
# Connect to database
# Windows/macOS/Linux:
psql -U postgres -d nested_tags_db

# In psql:
\dt  # List tables - should show "tag_trees"

SELECT COUNT(*) FROM tag_trees;  # Should work

\q  # Exit
```

---

## 🧪 Test the Full Application

1. **Create a tree:**
   - Click "+ New Tree"
   - Click "+ Add Child"
   - Add another child

2. **Edit elements:**
   - Click on tag name to edit
   - Edit data field

3. **Collapse/Expand:**
   - Click "v" or ">" button

4. **Save to database:**
   - Click "Export & Save"
   - Should see success message
   - Check console for JSON

5. **Verify in database:**
   ```bash
   psql -U postgres -d nested_tags_db
   SELECT * FROM tag_trees;
   \q
   ```

6. **Reload page:**
   - Refresh http://localhost:3000
   - Tree should load from database

---

## 🔧 Troubleshooting

### Error: "Connection refused" when starting backend

**Problem:** Cannot connect to PostgreSQL

**Solutions:**
```bash
# Check if PostgreSQL is running
# Windows:
Get-Service postgresql-x64-14

# macOS:
brew services list

# Linux:
sudo systemctl status postgresql

# If not running, start it:
# Windows: Services -> PostgreSQL -> Start
# macOS: brew services start postgresql@15
# Linux: sudo systemctl start postgresql
```

### Error: "Port 8000 already in use"

**Problem:** Another application using port 8000

**Solutions:**
```bash
# Find what's using port 8000
# Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :8000
kill -9 <PID>

# Or use different port:
python main.py --port 8001
```

### Error: "Port 3000 already in use"

**Problem:** Another application using port 3000

**Solutions:**
```bash
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :3000
kill -9 <PID>
```

### Error: "CORS error" in browser console

**Problem:** Frontend can't connect to backend

**Solutions:**
1. Verify backend is running on http://localhost:8000
2. Check in main.py that CORS is configured:
   ```python
   allow_origins=["http://localhost:3000", "*"]
   ```
3. Check browser console for actual error message
4. Try hard refresh: Ctrl+Shift+R (Cmd+Shift+R on Mac)

### Error: "npm ERR! code ENOENT"

**Problem:** Package files missing or corrupted

**Solutions:**
```bash
# Delete and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### Error: "ModuleNotFoundError" in Python

**Problem:** Python dependencies not installed

**Solutions:**
```bash
cd backend
pip install -r requirements.txt --force-reinstall
python main.py
```

### Error: "Database does not exist"

**Problem:** nested_tags_db not created

**Solutions:**
```bash
# Windows/macOS/Linux:
psql -U postgres

# In psql:
CREATE DATABASE nested_tags_db;
\l  # List databases to confirm

\q
```

---

## 📚 Next Steps

1. **Read the full README.md** for detailed documentation
2. **Explore the code:**
   - Frontend: `frontend/src/`
   - Backend: `backend/`
3. **Review API docs** at http://localhost:8000/docs
4. **Customize the application:**
   - Modify styles in CSS files
   - Add new features in components
   - Extend API endpoints
5. **Deploy:**
   - See README.md for Heroku/Vercel deployment

---

## 📝 Configuration Files

### Backend .env
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/nested_tags_db
API_HOST=0.0.0.0
API_PORT=8000
CORS_ORIGINS=["http://localhost:3000"]
```

### Frontend .env (optional)
```
REACT_APP_API_URL=http://localhost:8000/api
```

---

## 🐳 Docker Commands Reference

```bash
# Build and start all services
docker-compose up --build

# Start without rebuilding
docker-compose up

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Run command in container
docker-compose exec backend python main.py

# Rebuild specific service
docker-compose build backend
```

---

## 📞 Getting Help

1. **Check console errors** - Open browser DevTools (F12)
2. **Check backend logs** - Look at terminal output
3. **Check database** - Query directly using psql
4. **Review code comments** - Most files have helpful comments
5. **Refer to README.md** - Comprehensive documentation included

---

## ✨ You're All Set!

Your Nested Tags Tree application is ready to use. Start building amazing hierarchical tag structures! 🏷️

For more detailed information, see README.md and QUICKSTART.md in the project root.

**Happy tagging! 🚀**
