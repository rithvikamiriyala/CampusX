import { useState } from 'react';
import { Plus, Trash2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';

const TABS = ['Overview', 'Students', 'Events', 'Study Hub', 'Opportunities', 'Moderation', 'Announcements'];

export default function AdminDashboard() {
  const { users, toggleUserStatus } = useAuth();
  const {
    events,
    resources,
    opportunities,
    posts,
    announcements,
    saveEvent,
    deleteEvent,
    approveResource,
    deleteResource,
    addOpportunity,
    deleteOpportunity,
    deletePost,
    dismissPostReports,
    addAnnouncement,
    deleteAnnouncement,
  } = useData();
  const { addToast } = useToast();

  const [tab, setTab] = useState('Overview');
  const [newEvent, setNewEvent] = useState({
    title: '',
    category: 'Technical',
    date: '2027-02-20',
    time: '10:00 AM - 01:00 PM',
    venue: 'Auditorium',
    capacity: 100,
    organizer: 'CampusX Admin',
    description: '',
  });
  const [newOpp, setNewOpp] = useState({
    title: '',
    organization: '',
    category: 'Internships',
    eligibility: 'All Branches',
    deadline: '2027-03-15',
    applyUrl: 'https://example.com',
    verified: true,
    description: '',
  });
  const [newAnn, setNewAnn] = useState({ title: '', body: '' });

  const reportedPosts = posts.filter((p) => p.reports.length > 0);
  const pendingResources = resources.filter((r) => !r.approved);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-[#8064E9]" strokeWidth={1.5} />
            Admin Dashboard
          </h1>
          <p className="text-sm text-[#858398]">
            Manage students, events, study resources, opportunities, and moderation
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#25233A]/10 dark:border-white/10 pb-3">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
              tab === t
                ? 'bg-[#8064E9] text-white'
                : 'bg-white dark:bg-[#1B1929] text-[#858398] border border-[#25233A]/10 dark:border-white/10'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Users', value: users.length },
            { label: 'Active Events', value: events.length },
            { label: 'Pending PDFs', value: pendingResources.length },
            { label: 'Reported Posts', value: reportedPosts.length },
          ].map((s) => (
            <div key={s.label} className="cx-card p-5">
              <p className="text-xs text-[#858398]">{s.label}</p>
              <p className="text-2xl font-semibold mt-2">{s.value}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'Students' && (
        <div className="cx-card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F8F7FC] dark:bg-[#13121D] text-xs text-[#858398]">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Branch</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#25233A]/10 dark:divide-white/10">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="p-4 font-medium">{u.fullName}</td>
                  <td className="p-4 text-[#858398]">{u.email}</td>
                  <td className="p-4 text-[#858398]">{u.branch}</td>
                  <td className="p-4">
                    <span className={`text-xs font-medium ${u.active ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {u.active ? 'Active' : 'Suspended'}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {u.role !== 'ADMIN' && (
                      <button
                        onClick={() => {
                          toggleUserStatus(u.id);
                          addToast(`Updated status for ${u.fullName}`);
                        }}
                        className="cx-btn-secondary py-1.5 px-3 text-xs"
                      >
                        {u.active ? 'Suspend' : 'Activate'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'Events' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveEvent({ ...newEvent, capacity: Number(newEvent.capacity) });
              addToast('Event created');
              setNewEvent({ ...newEvent, title: '', description: '' });
            }}
            className="cx-card p-6 space-y-3"
          >
            <h2 className="text-base font-semibold flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
              Create Event
            </h2>
            <input
              type="text"
              required
              placeholder="Event title"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              className="cx-input"
            />
            <select
              value={newEvent.category}
              onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
              className="cx-input"
            >
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Workshops">Workshops</option>
              <option value="Seminars">Seminars</option>
              <option value="Hackathons">Hackathons</option>
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                className="cx-input"
              />
              <input
                type="number"
                min={1}
                value={newEvent.capacity}
                onChange={(e) => setNewEvent({ ...newEvent, capacity: e.target.value })}
                className="cx-input"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Venue"
              value={newEvent.venue}
              onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
              className="cx-input"
            />
            <textarea
              rows={2}
              required
              placeholder="Description"
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              className="cx-input"
            />
            <button type="submit" className="w-full cx-btn-primary">
              Publish Event
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {events.map((ev) => (
              <div key={ev.id} className="cx-card p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">{ev.title}</p>
                  <p className="text-xs text-[#858398]">
                    {ev.category} • {ev.date} • {ev.registeredUserIds.length}/{ev.capacity} registered
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteEvent(ev.id);
                    addToast('Event deleted', 'info');
                  }}
                  className="p-2 rounded-lg text-[#858398] hover:text-rose-600"
                  aria-label="Delete event"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Study Hub' && (
        <div className="space-y-3">
          {resources.map((res) => (
            <div key={res.id} className="cx-card p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">{res.title}</p>
                <p className="text-xs text-[#858398]">
                  {res.branch} • {res.subject} • Uploaded by {res.uploaderName} •{' '}
                  {res.approved ? 'Approved' : 'Pending Review'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!res.approved && (
                  <button
                    onClick={() => {
                      approveResource(res.id);
                      addToast('Resource approved');
                    }}
                    className="cx-btn-primary py-1.5 px-3 text-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Approve
                  </button>
                )}
                <button
                  onClick={() => {
                    deleteResource(res.id);
                    addToast('Resource deleted', 'info');
                  }}
                  className="p-2 rounded-lg text-[#858398] hover:text-rose-600"
                  aria-label="Delete resource"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Opportunities' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addOpportunity(newOpp);
              addToast('Opportunity added');
              setNewOpp({ ...newOpp, title: '', organization: '', description: '' });
            }}
            className="cx-card p-6 space-y-3"
          >
            <h2 className="text-base font-semibold">Add Opportunity</h2>
            <input
              type="text"
              required
              placeholder="Title"
              value={newOpp.title}
              onChange={(e) => setNewOpp({ ...newOpp, title: e.target.value })}
              className="cx-input"
            />
            <input
              type="text"
              required
              placeholder="Organization"
              value={newOpp.organization}
              onChange={(e) => setNewOpp({ ...newOpp, organization: e.target.value })}
              className="cx-input"
            />
            <select
              value={newOpp.category}
              onChange={(e) => setNewOpp({ ...newOpp, category: e.target.value })}
              className="cx-input"
            >
              <option value="Internships">Internships</option>
              <option value="Hackathons">Hackathons</option>
              <option value="Coding Competitions">Coding Competitions</option>
              <option value="Student Ambassador">Student Ambassador</option>
              <option value="Workshops">Workshops</option>
              <option value="Certifications">Certifications</option>
            </select>
            <input
              type="date"
              value={newOpp.deadline}
              onChange={(e) => setNewOpp({ ...newOpp, deadline: e.target.value })}
              className="cx-input"
            />
            <textarea
              rows={2}
              required
              placeholder="Description"
              value={newOpp.description}
              onChange={(e) => setNewOpp({ ...newOpp, description: e.target.value })}
              className="cx-input"
            />
            <button type="submit" className="w-full cx-btn-primary">
              Publish Opportunity
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {opportunities.map((opp) => (
              <div key={opp.id} className="cx-card p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">{opp.title}</p>
                  <p className="text-xs text-[#858398]">
                    {opp.organization} • {opp.category} • Deadline {opp.deadline}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deleteOpportunity(opp.id);
                    addToast('Opportunity deleted', 'info');
                  }}
                  className="p-2 rounded-lg text-[#858398] hover:text-rose-600"
                  aria-label="Delete opportunity"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'Moderation' && (
        <div className="space-y-3">
          {reportedPosts.length === 0 ? (
            <div className="cx-card p-6 text-sm text-[#858398]">
              No reported community posts right now.
            </div>
          ) : (
            reportedPosts.map((p) => (
              <div key={p.id} className="cx-card p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">{p.title}</p>
                  <p className="text-xs text-[#858398]">
                    By {p.authorName} • {p.reports.length} report(s)
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      dismissPostReports(p.id);
                      addToast('Reports dismissed', 'info');
                    }}
                    className="cx-btn-secondary py-1.5 px-3 text-xs"
                  >
                    Dismiss
                  </button>
                  <button
                    onClick={() => {
                      deletePost(p.id);
                      addToast('Post removed', 'info');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs"
                  >
                    Remove Post
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'Announcements' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addAnnouncement(newAnn.title, newAnn.body);
              addToast('Announcement published');
              setNewAnn({ title: '', body: '' });
            }}
            className="cx-card p-6 space-y-3"
          >
            <h2 className="text-base font-semibold">New Announcement</h2>
            <input
              type="text"
              required
              placeholder="Title"
              value={newAnn.title}
              onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
              className="cx-input"
            />
            <textarea
              rows={3}
              required
              placeholder="Announcement details..."
              value={newAnn.body}
              onChange={(e) => setNewAnn({ ...newAnn, body: e.target.value })}
              className="cx-input"
            />
            <button type="submit" className="w-full cx-btn-primary">
              Post Announcement
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {announcements.map((a) => (
              <div key={a.id} className="cx-card p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold">{a.title}</p>
                  <p className="text-xs text-[#858398] mt-0.5">{a.body}</p>
                </div>
                <button
                  onClick={() => {
                    deleteAnnouncement(a.id);
                    addToast('Announcement deleted', 'info');
                  }}
                  className="p-2 rounded-lg text-[#858398] hover:text-rose-600"
                  aria-label="Delete announcement"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
