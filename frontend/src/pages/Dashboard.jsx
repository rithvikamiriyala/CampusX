import { Link } from 'react-router-dom';
import {
  Calendar,
  BookOpen,
  FolderGit2,
  Briefcase,
  Bell,
  ArrowRight,
  Megaphone,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

export default function Dashboard() {
  const { currentUser } = useAuth();
  const {
    events,
    resources,
    projects,
    opportunities,
    announcements,
    notifications,
    bookmarkedResourceIds,
  } = useData();

  const myRegisteredEvents = events.filter((e) =>
    e.registeredUserIds.includes(currentUser?.id)
  );
  const savedResources = resources.filter((r) =>
    bookmarkedResourceIds.includes(r.id)
  );
  const myProjects = projects.filter((p) =>
    p.members.some((m) => m.id === currentUser?.id)
  );
  const myNotifications = notifications
    .filter((n) => n.userId === currentUser?.id)
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {currentUser?.fullName}
          </h1>
          <p className="text-sm text-[#858398]">
            {currentUser?.branch} • {currentUser?.academicYear} • CampusX Dashboard
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link to="/events" className="cx-btn-secondary">
            Browse Events
          </Link>
          <Link to="/study-hub" className="cx-btn-primary">
            Open Study Hub
          </Link>
        </div>
      </div>

      {/* Activity Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Registered Events', value: myRegisteredEvents.length, icon: Calendar, to: '/events' },
          { label: 'Saved Study PDFs', value: savedResources.length, icon: BookOpen, to: '/study-hub' },
          { label: 'Active Projects', value: myProjects.length, icon: FolderGit2, to: '/projects' },
          { label: 'Open Opportunities', value: opportunities.length, icon: Briefcase, to: '/opportunities' },
        ].map(({ label, value, icon: Icon, to }) => (
          <Link key={label} to={to} className="cx-card p-5 hover:border-[#8064E9]/40 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-[#858398]">{label}</span>
              <Icon className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
            </div>
            <p className="text-2xl font-semibold">{value}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Events + Project Activity */}
        <div className="lg:col-span-2 space-y-6">
          <section className="cx-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold">Upcoming Events</h2>
              <Link to="/events" className="text-xs font-medium text-[#8064E9] inline-flex items-center gap-1 hover:underline">
                View all <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="space-y-3">
              {events.slice(0, 3).map((ev) => {
                const registered = ev.registeredUserIds.includes(currentUser?.id);
                return (
                  <Link
                    key={ev.id}
                    to={`/events/${ev.id}`}
                    className="flex items-center justify-between p-3.5 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10 hover:border-[#8064E9]/40 transition-colors"
                  >
                    <div>
                      <p className="text-sm font-medium">{ev.title}</p>
                      <p className="text-xs text-[#858398] mt-0.5">
                        {ev.date} • {ev.venue}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-md ${
                        registered
                          ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9]'
                      }`}
                    >
                      {registered ? 'Registered' : ev.category}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="cx-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold">Saved Study Materials</h2>
              <Link to="/study-hub" className="text-xs font-medium text-[#8064E9] inline-flex items-center gap-1 hover:underline">
                Study Hub <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="space-y-3">
              {savedResources.slice(0, 3).map((res) => (
                <div
                  key={res.id}
                  className="flex items-center justify-between p-3.5 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10"
                >
                  <div>
                    <p className="text-sm font-medium">{res.title}</p>
                    <p className="text-xs text-[#858398] mt-0.5">
                      {res.branch} • {res.subject} • {res.fileSizeKb} KB
                    </p>
                  </div>
                  <a
                    href={res.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-[#8064E9] hover:underline"
                  >
                    Open PDF
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Announcements & Notifications */}
        <div className="space-y-6">
          <section className="cx-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Megaphone className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
              <h2 className="text-base font-semibold">Announcements</h2>
            </div>
            <div className="space-y-3">
              {announcements.slice(0, 3).map((ann) => (
                <div key={ann.id} className="p-3 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D]">
                  <p className="text-sm font-medium">{ann.title}</p>
                  <p className="text-xs text-[#858398] mt-1">{ann.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="cx-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
                <h2 className="text-base font-semibold">Recent Notifications</h2>
              </div>
              <Link to="/notifications" className="text-xs font-medium text-[#8064E9] hover:underline">
                All
              </Link>
            </div>
            <div className="space-y-3">
              {myNotifications.map((n) => (
                <div key={n.id} className="text-sm border-b border-[#25233A]/10 dark:border-white/10 pb-2.5 last:border-none last:pb-0">
                  <p className="font-medium text-xs">{n.title}</p>
                  <p className="text-xs text-[#858398] mt-0.5">{n.message}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
