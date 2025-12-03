# 💻 JanSahayak — Installation Guide

Follow these steps to set up the project on your local machine.

## Prerequisites
Make sure you have the following installed:
- Python 3.x
- Node.js & npm (or yarn)
- PostgreSQL
- Git

---

## 1. Clone the repository
Open your terminal and run:

```bash
git clone https://github.com/SinanTakildar/JANSAHYAK.git
cd JANSAHYAK
```

## 2. Backend setup (Django)

1. Ensure you're in the project root (the folder containing `manage.py`).

2. Create a virtual environment:

```bash
# macOS / Linux
python3 -m venv venv

# Windows (PowerShell)
python -m venv venv
```

3. Activate the virtual environment:

```bash
# macOS / Linux
source venv/bin/activate

# Windows (PowerShell)
venv\Scripts\Activate.ps1

# Windows (cmd)
venv\Scripts\activate.bat
```

4. Install Python dependencies:

```bash
pip install -r requirements.txt
```

5. Environment variables:
Create a `.env` file in the project root and add your keys. Example:

```env
# Django
SECRET_KEY=your_django_secret_key
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

# Database (PostgreSQL)
DB_NAME=your_db_name
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=5432

# Third-party / API keys
OPENAI_API_KEY=your_openai_api_key
```

If the project uses `DATABASE_URL`, set it accordingly:
```env
DATABASE_URL=postgres://<user>:<password>@<host>:<port>/<dbname>
```

6. PostgreSQL: create the database (example CLI commands)

```bash
# Using createdb (if your user has permission)
createdb your_db_name

# Or via psql as postgres superuser
psql -U postgres -c "CREATE DATABASE your_db_name;"
# then create/assign user and password as needed
```

7. Run migrations and collect static files (if applicable):

```bash
python manage.py makemigrations
python manage.py migrate
python manage.py collectstatic --noinput
```

8. Create a Django superuser (optional but useful for admin access):

```bash
python manage.py createsuperuser
```

9. Run the development server:

```bash
python manage.py runserver
```

By default the backend will be at: `http://127.0.0.1:8000/`

If you need it accessible from other machines for testing, run:
```bash
python manage.py runserver 0.0.0.0:8000
```

## 3. Frontend setup (React)

1. Open a new terminal (keep the backend running) and navigate to the frontend folder:

```bash
cd frontend
```

2. Install Node modules:

```bash
npm install
# or, if using yarn:
# yarn install
```

3. Frontend environment variables
If the frontend expects an API base URL, create a `.env` in `frontend/` with something like:

```env
REACT_APP_API_BASE_URL=http://127.0.0.1:8000
```

4. Start the development server:

```bash
npm start
# or
# yarn start
```

The frontend will typically open at `http://localhost:3000/`.

5. Build for production:

```bash
npm run build
# or
# yarn build
```

## 4. Common troubleshooting

- If you get database connection errors: verify `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` in `.env`, and ensure PostgreSQL is running.
- If migrations fail: double-check installed packages and the Python version.
- If static files are missing in production: run `python manage.py collectstatic` and configure your static files serving (e.g., via nginx or WhiteNoise).
- Virtual environment activation commands vary by shell — adjust accordingly.

---