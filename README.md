# Local Service Finder

Local Service Finder is a full-stack, mobile-friendly web application built for Maramag, Bukidnon, Philippines. It helps residents find trusted local service providers such as plumbers, electricians, mechanics, tutors, repair technicians, water delivery workers, and other practical community services.

## Core Features

### Customer Side
- Register and login
- Search providers by category, keyword, and barangay
- View provider details
- Call or send SMS directly
- Save favorite providers
- Leave ratings and reviews
- Report fake or inappropriate listings

### Service Provider Side
- Register and login
- Create and update provider profile
- Set category, skills, area coverage, and availability
- Wait for admin approval before public listing appears
- Mark listing as featured-ready for future monetization

### Admin Side
- Secure admin dashboard
- View totals for users, providers, categories, reviews, and reports
- Approve or reject provider listings
- Review reported listings
- Delete problem reviews if needed

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend
- FastAPI
- SQLAlchemy
- JWT Authentication

### Database
- SQLite by default for simple local setup
- Can be changed later to PostgreSQL

## Project Structure

```text
local-service-finder/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── admin.py
│   │   │   ├── auth.py
│   │   │   ├── categories.py
│   │   │   ├── favorites.py
│   │   │   ├── providers.py
│   │   │   ├── reports.py
│   │   │   └── reviews.py
│   │   ├── core/
│   │   │   ├── deps.py
│   │   │   └── security.py
│   │   ├── db/
│   │   │   └── database.py
│   │   ├── models/
│   │   │   ├── category.py
│   │   │   ├── favorite.py
│   │   │   ├── provider.py
│   │   │   ├── report.py
│   │   │   ├── review.py
│   │   │   └── user.py
│   │   ├── schemas/
│   │   │   ├── auth.py
│   │   │   ├── category.py
│   │   │   ├── provider.py
│   │   │   ├── report.py
│   │   │   └── review.py
│   │   ├── services/
│   │   │   └── provider_service.py
│   │   ├── main.py
│   │   └── seed.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── data/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   ├── customer/
│   │   │   └── provider/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Database Tables

### Users
- id
- full_name
- email
- phone
- password_hash
- role
- created_at

### Providers
- id
- user_id
- business_name_or_provider_name
- category_id
- description
- skills
- barangay
- address
- phone
- availability_status
- area_coverage
- is_verified
- is_featured
- profile_photo
- average_rating
- created_at

### Categories
- id
- name

### Reviews
- id
- provider_id
- user_id
- rating
- comment
- created_at

### Favorites
- id
- user_id
- provider_id

### Reports
- id
- reporter_user_id
- provider_id
- reason
- status
- created_at

## Sample Seed Data Included
The seed script includes:
- 1 admin account
- 4 sample service providers based in Maramag, Bukidnon
- 1 sample customer
- default service categories
- sample reviews

### Default Accounts

#### Admin
- Email: `admin@localservicefinder.ph`
- Password: `admin123`

#### Sample Customer
- Email: `maria@example.com`
- Password: `password123`

#### Sample Providers
- `juan@example.com`
- `mark@example.com`
- `ana@example.com`
- `lito@example.com`
- Password for all sample providers: `password123`

## How to Run Locally

## 1. Clone or Create the Project Folder

### If the repo already exists
```cmd
git clone https://github.com/your-username/local-service-finder.git
cd local-service-finder
```

### If you want to create a new repo using CMD
```cmd
mkdir local-service-finder
cd local-service-finder
git init
```

After that, copy the `backend` and `frontend` folders into this project.

## 2. Run the Backend

```cmd
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python -m app.seed
uvicorn app.main:app --reload
```

Backend runs at:
- `http://127.0.0.1:8000`
- Swagger docs: `http://127.0.0.1:8000/docs`

## 3. Run the Frontend
Open a new terminal:

```cmd
cd frontend
npm install
npm run dev
```

Frontend runs at:
- `http://127.0.0.1:5173`

## Important Notes
- Provider listings only appear publicly when `is_verified = true`
- Users must be logged in to leave reviews, save favorites, or report listings
- Ratings update the provider's average score
- Duplicate provider phone numbers are blocked
- SQLite is used for simple setup, but can be replaced later with PostgreSQL

## Main API Routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Categories
- `GET /api/categories`
- `POST /api/categories?name=...` admin only

### Providers
- `GET /api/providers`
- `GET /api/providers/{provider_id}`
- `GET /api/providers/me` provider only
- `POST /api/providers` provider only
- `PUT /api/providers/me` provider only
- `GET /api/providers/{provider_id}/reviews`
- `GET /api/providers/favorites/me`

### Reviews
- `POST /api/providers/{provider_id}/reviews`

### Favorites
- `POST /api/favorites/{provider_id}`
- `DELETE /api/favorites/{provider_id}`

### Reports
- `POST /api/providers/{provider_id}/reports`

### Admin
- `GET /api/admin/dashboard`
- `GET /api/admin/providers`
- `PATCH /api/admin/providers/{provider_id}/verify`
- `PATCH /api/admin/providers/{provider_id}/reject`
- `DELETE /api/admin/providers/{provider_id}`
- `GET /api/admin/reports`
- `PATCH /api/admin/reports/{report_id}/resolve`
- `DELETE /api/admin/reviews/{review_id}`

## How to Create and Push the Repo Using CMD

```cmd
cd path\to\local-service-finder
git init
git add .
git commit -m "Initial commit - Local Service Finder"
git branch -M main
git remote add origin https://github.com/your-username/local-service-finder.git
git push -u origin main
```

## Suggested Next Improvements
- Add image upload instead of photo URL only
- Add map view with coordinates
- Add in-app chat
- Add SMS gateway integration
- Add analytics for popular services in Maramag
- Add Cebuano language support
- Move SQLite to PostgreSQL for deployment
- Add audit logs and stronger moderation tools
