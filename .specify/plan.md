# CampusX Technical Plan & Task Breakdown

## Architecture
- `frontend/` — Vite + React 18 + Tailwind CSS v3 + React Router v6 + Lucide React
  - `src/context/` — `AuthContext`, `ThemeContext`, `DataContext`, `ToastContext`
  - `src/services/api.js` — REST client targeting `VITE_API_BASE_URL` with local persistence fallback
  - `src/components/layout/` — `Navbar`, `DashboardLayout`, `Sidebar`, `GlobalSearch`
  - `src/components/ui/` — `Modal`, `ConfirmDialog`, `EmptyState`, `Badge`, `ToastContainer`
  - `src/pages/` — `Landing`, `Auth` (`Login`, `Register`, `ForgotPassword`), `Dashboard`, `Events`, `EventDetail`, `MyEvents`, `StudyHub`, `Projects`, `Opportunities`, `Community`, `Profile`, `Notifications`, `Settings`, `AdminDashboard`, `NotFound`
- `backend/` — Maven + Java 17 + Spring Boot 3.3 + Spring Security (JWT) + Spring Data JPA + MySQL
  - `src/main/resources/schema.sql` — 15 normalized MySQL tables
  - `src/main/java/com/campusx/` — `config`, `security`, `entity`, `repository`, `dto`, `controller`, `exception`
