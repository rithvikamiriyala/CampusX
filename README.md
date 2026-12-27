# CampusX

**Tagline:** Your Campus. Your Community. Your Growth.

CampusX is a full-stack Smart Campus Community and Student Productivity Platform built with **React + Tailwind CSS + React Router + Lucide** on the frontend and **Java 17 + Spring Boot + Spring Security (JWT) + MySQL** on the backend.

## Folder Structure

- `frontend/` — React (Vite) + Tailwind CSS SPA
- `backend/` — Java 17 + Spring Boot 3.3 REST API & MySQL `schema.sql`
- `.specify/` — Spec-Kit constitution, specification, and technical plan
- `.agents/skills/` — Installed `spec-kit` and `unslop` skills

## Running Frontend Locally

```bash
cd frontend
npm install
npm run dev
```

Demo accounts (available on `/login` via **Demo Student** / **Demo Admin** buttons):
- **Student:** `asha.sharma@campusx.edu` / `student123`
- **Admin:** `admin@campusx.edu` / `admin123`

## Running Spring Boot Backend & MySQL

1. Install **Java 17+**, **Maven**, and **MySQL 8+**.
2. Create the database and 15 normalized tables:
   ```bash
   mysql -u root -p < backend/src/main/resources/schema.sql
   ```
3. Configure environment variables:
   - `DB_URL=jdbc:mysql://localhost:3306/campusx?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`
   - `DB_USERNAME=your_mysql_user`
   - `DB_PASSWORD=your_mysql_password`
   - `JWT_SECRET=your_256_bit_secret`
   - `CORS_ALLOWED_ORIGINS=http://localhost:5173`
4. Start the backend:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

## Deployment
- **Frontend:** Deploy `frontend/` to Vercel (`npm run build`, output `dist/`). Set `VITE_API_BASE_URL` to your hosted backend URL.
- **Backend & DB:** Deploy `backend/` to Render / Railway / Fly.io with managed MySQL.
