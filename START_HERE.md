# 🚀 HR Dashboard - Local Setup Guide

## Quick Start (Windows)

### 1. Backend Setup
```bash
# Navigate to backend directory
cd fast_apis

# Run the setup script
setup_backend.bat

# Start the backend server
run_backend.bat
```

### 2. Frontend Setup
```bash
# Navigate to frontend directory (from org_dashboard root)
cd ..

# Run the setup script
setup_frontend.bat

# Start the frontend server
run_frontend.bat
```

## Manual Setup

### Backend (FastAPI)
```bash
cd fast_apis

# Create virtual environment
python -m venv venv

# Activate virtual environment (PowerShell)
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install fastapi==0.104.1
pip install uvicorn[standard]==0.24.0
pip install pydantic==2.5.0
pip install pydantic-settings==2.1.0
pip install sqlalchemy==2.0.23
pip install pandas==2.1.4
pip install email-validator==2.1.0
pip install python-multipart==0.0.6
pip install python-jose[cryptography]==3.3.0
pip install passlib[bcrypt]==1.7.4
pip install python-dateutil==2.8.2
pip install google-api-python-client==2.108.0
pip install google-auth-httplib2==0.1.1
pip install google-auth-oauthlib==1.1.0

# Try psycopg2-binary (if fails, use alternative)
pip install psycopg2-binary==2.9.9

# Start the server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend (React)
```bash
# Install dependencies
npm install

# Start the development server
npm start
```

## 🌐 Access Your Dashboard

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/health

## 🗄️ Database

The project is configured to use Supabase (PostgreSQL) with the following settings:
- **Host**: aws-1-us-west-1.pooler.supabase.com
- **Port**: 6543
- **Database**: postgres
- **User**: postgres.xukilzmltsqfvgemiubc

## 🔧 Troubleshooting

### Backend Issues
1. **psycopg2-binary installation fails**: 
   - Install PostgreSQL client tools
   - Or use an alternative database driver

2. **Port 8000 already in use**:
   ```bash
   # Use a different port
   python -m uvicorn app.main:app --reload --port 8001
   ```

3. **Database connection fails**:
   - Check your `.env` file in `fast_apis/` directory
   - Verify Supabase credentials

### Frontend Issues
1. **Port 3000 already in use**:
   - React will automatically suggest using port 3001
   - Or set PORT environment variable: `set PORT=3001 && npm start`

2. **API connection fails**:
   - Make sure backend is running on port 8000
   - Check CORS settings in backend

## 📁 Project Structure
```
org_dashboard/
├── fast_apis/          # Backend (FastAPI)
│   ├── app/
│   ├── requirements.txt
│   ├── .env
│   └── setup_backend.bat
├── src/                # Frontend (React)
├── package.json
└── setup_frontend.bat
```

## 🎯 Features Available
- Employee Management
- Survey Creation & Analytics
- Event Management
- Hiring Process Management
- Google Forms Integration
- Email Notifications

## 🚀 Next Steps
1. Start both backend and frontend servers
2. Open http://localhost:3000 in your browser
3. Test the API endpoints at http://localhost:8000/docs
4. Create your first survey or employee record

Happy coding! 🎉
