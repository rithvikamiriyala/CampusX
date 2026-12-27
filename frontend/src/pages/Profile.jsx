import { useState } from 'react';
import { Code2, Globe, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Profile() {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    fullName: currentUser.fullName || '',
    branch: currentUser.branch || 'CSE',
    academicYear: currentUser.academicYear || '1st Year',
    bio: currentUser.bio || '',
    skillsText: (currentUser.skills || []).join(', '),
    achievementsText: (currentUser.achievements || []).join(', '),
    certificationsText: (currentUser.certifications || []).join(', '),
    githubUrl: currentUser.githubUrl || '',
    linkedinUrl: currentUser.linkedinUrl || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      fullName: form.fullName,
      branch: form.branch,
      academicYear: form.academicYear,
      bio: form.bio,
      skills: form.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      achievements: form.achievementsText.split(',').map((s) => s.trim()).filter(Boolean),
      certifications: form.certificationsText.split(',').map((s) => s.trim()).filter(Boolean),
      githubUrl: form.githubUrl,
      linkedinUrl: form.linkedinUrl,
    });
    addToast('Profile updated');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="cx-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] flex items-center justify-center text-lg font-semibold">
            {currentUser.avatarInitials}
          </div>
          <div>
            <h1 className="text-xl font-semibold">{currentUser.fullName}</h1>
            <p className="text-sm text-[#858398]">
              {currentUser.email} • {currentUser.branch} • {currentUser.academicYear}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {form.githubUrl && (
            <a href={form.githubUrl} target="_blank" rel="noreferrer" className="cx-btn-secondary py-2 px-3 text-xs">
              <Code2 className="w-4 h-4" strokeWidth={1.5} />
              GitHub
            </a>
          )}
          {form.linkedinUrl && (
            <a href={form.linkedinUrl} target="_blank" rel="noreferrer" className="cx-btn-secondary py-2 px-3 text-xs">
              <Globe className="w-4 h-4" strokeWidth={1.5} />
              LinkedIn
            </a>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="cx-card p-6 space-y-4">
        <h2 className="text-base font-semibold">Edit Student Profile</h2>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="cx-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Branch</label>
            <input
              type="text"
              value={form.branch}
              onChange={(e) => setForm({ ...form, branch: e.target.value })}
              className="cx-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Academic Year</label>
            <input
              type="text"
              value={form.academicYear}
              onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
              className="cx-input"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Short Bio</label>
          <textarea
            rows={2}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="cx-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Technical Skills (comma separated)</label>
          <input
            type="text"
            value={form.skillsText}
            onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
            className="cx-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Achievements (comma separated)</label>
          <input
            type="text"
            value={form.achievementsText}
            onChange={(e) => setForm({ ...form, achievementsText: e.target.value })}
            className="cx-input"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Certifications (comma separated)</label>
          <input
            type="text"
            value={form.certificationsText}
            onChange={(e) => setForm({ ...form, certificationsText: e.target.value })}
            className="cx-input"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">GitHub URL</label>
            <input
              type="url"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="cx-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">LinkedIn URL</label>
            <input
              type="url"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="cx-input"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button type="submit" className="cx-btn-primary">
            <Save className="w-4 h-4" strokeWidth={1.5} />
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}
