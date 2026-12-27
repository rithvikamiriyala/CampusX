import { useMemo, useState } from 'react';
import { FolderGit2, Code2, Plus, Search, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';

export default function Projects() {
  const { currentUser } = useAuth();
  const { projects, createProject, requestJoinProject, handleJoinRequest } = useData();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [createOpen, setCreateOpen] = useState(false);
  const [joinTarget, setJoinTarget] = useState(null);
  const [joinMessage, setJoinMessage] = useState('');

  const [form, setForm] = useState({
    title: '',
    description: '',
    techStackText: '',
    githubUrl: '',
    status: 'Recruiting',
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q));
      return matchStatus && matchQ;
    });
  }, [projects, search, statusFilter]);

  const handleCreate = (e) => {
    e.preventDefault();
    createProject(
      {
        title: form.title,
        description: form.description,
        techStack: form.techStackText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        githubUrl: form.githubUrl,
        status: form.status,
      },
      currentUser
    );
    addToast('Project published!');
    setCreateOpen(false);
    setForm({ title: '', description: '', techStackText: '', githubUrl: '', status: 'Recruiting' });
  };

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    try {
      requestJoinProject(joinTarget.id, currentUser, joinMessage);
      addToast('Join request sent to project lead');
      setJoinTarget(null);
      setJoinMessage('');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Project Collaboration</h1>
          <p className="text-sm text-[#858398]">
            Publish ideas, find teammates, and manage join requests
          </p>
        </div>
        <button onClick={() => setCreateOpen(true)} className="cx-btn-primary">
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          New Project
        </button>
      </div>

      <div className="cx-card p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#858398] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project or tech stack..."
            className="cx-input pl-9"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Recruiting', 'In Progress', 'Completed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                statusFilter === st
                  ? 'bg-[#8064E9] text-white'
                  : 'bg-[#F8F7FC] dark:bg-[#13121D] text-[#858398]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FolderGit2}
          title="No projects match your filter"
          description="Create a new project idea or broaden your search."
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((proj) => {
            const isOwner = proj.ownerId === currentUser.id;
            const isMember = proj.members.some((m) => m.id === currentUser.id);
            const hasPending = proj.joinRequests.some(
              (r) => r.userId === currentUser.id && r.status === 'PENDING'
            );
            const pendingRequests = proj.joinRequests.filter((r) => r.status === 'PENDING');

            return (
              <article key={proj.id} className="cx-card p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] text-xs font-medium">
                      {proj.status}
                    </span>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#858398] hover:text-[#25233A] dark:hover:text-white"
                      >
                        <Code2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Repository
                      </a>
                    )}
                  </div>

                  <h2 className="text-base font-semibold mb-2">{proj.title}</h2>
                  <p className="text-sm text-[#858398] mb-4">{proj.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs text-[#858398] space-y-1">
                    <p className="flex items-center gap-1.5 font-medium text-[#25233A] dark:text-[#F4F3FA]">
                      <Users className="w-3.5 h-3.5 text-[#8064E9]" strokeWidth={1.5} />
                      Team ({proj.members.length})
                    </p>
                    <p>{proj.members.map((m) => `${m.name} (${m.branch})`).join(', ')}</p>
                  </div>
                </div>

                {isOwner && pendingRequests.length > 0 && (
                  <div className="p-3 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10 space-y-2">
                    <p className="text-xs font-semibold">Pending Join Requests</p>
                    {pendingRequests.map((req) => (
                      <div key={req.id} className="flex items-center justify-between gap-2 text-xs">
                        <div>
                          <p className="font-medium">{req.userName} ({req.branch})</p>
                          <p className="text-[#858398]">{req.message}</p>
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <button
                            onClick={() => {
                              handleJoinRequest(proj.id, req.id, 'ACCEPTED');
                              addToast(`Accepted ${req.userName}`);
                            }}
                            className="px-2.5 py-1 rounded bg-emerald-600 text-white"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => {
                              handleJoinRequest(proj.id, req.id, 'REJECTED');
                              addToast(`Declined ${req.userName}`, 'info');
                            }}
                            className="px-2.5 py-1 rounded bg-rose-600 text-white"
                          >
                            Decline
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-[#25233A]/10 dark:border-white/10 flex items-center justify-between">
                  <span className="text-xs text-[#858398]">Lead: {proj.ownerName}</span>
                  {!isMember && (
                    <button
                      disabled={hasPending}
                      onClick={() => setJoinTarget(proj)}
                      className="cx-btn-primary py-2 px-3 text-xs"
                    >
                      {hasPending ? 'Request Pending' : 'Request to Join'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Create Project Modal */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Publish Project Idea">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Project Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="cx-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="cx-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tech Stack (comma separated)</label>
            <input
              type="text"
              required
              value={form.techStackText}
              onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
              placeholder="React, Spring Boot, MySQL"
              className="cx-input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="cx-input"
              >
                <option value="Recruiting">Recruiting</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">GitHub URL</label>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                placeholder="https://github.com/..."
                className="cx-input"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setCreateOpen(false)} className="cx-btn-secondary">
              Cancel
            </button>
            <button type="submit" className="cx-btn-primary">
              Publish
            </button>
          </div>
        </form>
      </Modal>

      {/* Join Request Modal */}
      <Modal
        open={Boolean(joinTarget)}
        onClose={() => setJoinTarget(null)}
        title={`Join ${joinTarget?.title || ''}`}
      >
        <form onSubmit={handleJoinSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Short Note to Team Lead</label>
            <textarea
              rows={3}
              required
              value={joinMessage}
              onChange={(e) => setJoinMessage(e.target.value)}
              placeholder="Share your skills and how you'd like to contribute..."
              className="cx-input"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setJoinTarget(null)} className="cx-btn-secondary">
              Cancel
            </button>
            <button type="submit" className="cx-btn-primary">
              Send Request
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
