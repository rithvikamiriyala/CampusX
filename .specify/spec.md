# CampusX Specification

## Core User Scenarios
1. **Visitor on Landing Page:** Explores CampusX features, how it works, community highlights, platform stats, and sample testimonials; clicks Get Started or Explore Campus.
2. **Student Authentication:** Registers with college email, logs in with role-based redirect to `/dashboard`, or resets password.
3. **Student Dashboard:** Views personalized summary, upcoming events, announcements, saved study materials, recommended opportunities, project activity, notifications, and uses global search & dark mode.
4. **Events:** Browses/searches/filters events by category (Technical, Cultural, Workshops, Seminars, Hackathons), views details, registers (preventing duplicates and respecting capacity), and manages registrations on My Registered Events.
5. **Study Hub:** Filters by branch, year, semester, subject, and type (PDF notes, question papers, lab manuals); previews PDFs (including `java-basics.pdf`), downloads, bookmarks, and uploads validated PDFs.
6. **Projects:** Creates project ideas with tech stack tags & GitHub links, searches/filters, requests to join, and accepts/rejects incoming requests.
7. **Opportunities:** Discovers internships, hackathons, competitions, ambassador programs, workshops, and certifications with verified vs community-submitted badges, deadline reminders, and bookmarks.
8. **Community:** Creates posts (questions, ideas, achievements), likes, comments, deletes own posts, searches, and reports inappropriate content.
9. **Profile & Notifications:** Edits profile (skills, bio, links, academic details) and manages read/unread notifications.
10. **Admin Dashboard:** Protected `/admin` route to manage students, events, registrations, resources, opportunities, posts, reports, announcements, and platform stats.
