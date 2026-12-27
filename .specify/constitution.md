# CampusX Constitution

## 1. Identity & Purpose
- **Name:** CampusX
- **Tagline:** Your Campus. Your Community. Your Growth.
- **Purpose:** All-in-one Smart Campus Community and Student Productivity Platform.

## 2. Design Principles (Unslop)
- **Palette:** Primary `#8064E9`, Light Lavender `#F0ECFF`, Background `#F8F7FC`, Surface `#FFFFFF`, Dark Text `#25233A`, Secondary Text `#858398`, with full Light & Dark mode support.
- **Typography:** `Inter` / `Plus Jakarta Sans`, weights `400`, `500`, `600`, `tabular-nums`, sentence case labels.
- **Spacing:** Strict 4px grid (`4, 8, 12, 16, 20, 24, 32, 48, 64, 80, 96`).
- **Icons:** Lucide React line icons (`16px` / `18px`, `strokeWidth={1.5}`), zero emoji icons in chrome.
- **Restraint:** No excessive gradients, no glowing blobs, no placeholder non-functional buttons.

## 3. Engineering Principles
- Separate `frontend/` (React + Vite + Tailwind CSS + React Router) and `backend/` (Java 17 + Spring Boot + Spring Security + MySQL).
- Normalized MySQL schema with 15 tables, foreign keys, constraints, indexes, and timestamps.
- Environment-variable-driven secrets (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`).
- Frontend integrates with Spring Boot REST APIs and includes a transparent local demo data store so all features work interactively even without a live MySQL instance.
