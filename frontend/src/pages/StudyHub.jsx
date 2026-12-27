import { useMemo, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  Download,
  Eye,
  FileText,
  Search,
  Upload,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import Modal from '../components/ui/Modal';
import EmptyState from '../components/ui/EmptyState';

const TYPES = ['All', 'PDF Notes', 'Question Papers', 'Lab Manuals'];
const BRANCHES = ['All', 'CSE', 'IT', 'ECE', 'ME'];
const YEARS = ['All', '1st Year', '2nd Year', '3rd Year', '4th Year'];

export default function StudyHub() {
  const { currentUser } = useAuth();
  const {
    resources,
    bookmarkedResourceIds,
    toggleResourceBookmark,
    incrementDownload,
    addResource,
  } = useData();
  const { addToast } = useToast();

  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [branch, setBranch] = useState('All');
  const [year, setYear] = useState('All');
  const [previewRes, setPreviewRes] = useState(null);
  const [uploadOpen, setUploadOpen] = useState(false);

  const [uploadForm, setUploadForm] = useState({
    title: '',
    type: 'PDF Notes',
    branch: 'CSE',
    academicYear: '1st Year',
    semester: 'Sem 1',
    subject: '',
    description: '',
    file: null,
  });

  const visibleResources = useMemo(() => {
    const q = search.trim().toLowerCase();
    return resources.filter((r) => {
      if (!r.approved && currentUser.role !== 'ADMIN') return false;
      const matchType = type === 'All' || r.type === type;
      const matchBranch = branch === 'All' || r.branch === branch;
      const matchYear = year === 'All' || r.academicYear === year;
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.uploaderName.toLowerCase().includes(q);
      return matchType && matchBranch && matchYear && matchQ;
    });
  }, [resources, currentUser.role, search, type, branch, year]);

  const handleUpload = (e) => {
    e.preventDefault();
    const file = uploadForm.file;
    if (!file) {
      addToast('Please select a PDF file to upload.', 'error');
      return;
    }
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      addToast('Only PDF files are permitted.', 'error');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      addToast('File size must be 10 MB or smaller.', 'error');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    addResource({
      title: uploadForm.title,
      type: uploadForm.type,
      branch: uploadForm.branch,
      academicYear: uploadForm.academicYear,
      semester: uploadForm.semester,
      subject: uploadForm.subject,
      description: uploadForm.description,
      fileName: file.name,
      fileSizeKb: Math.max(1, Math.round(file.size / 1024)),
      fileUrl: objectUrl,
      uploaderName: currentUser.fullName,
    });
    addToast('PDF submitted for admin moderation.');
    setUploadOpen(false);
    setUploadForm({
      title: '',
      type: 'PDF Notes',
      branch: 'CSE',
      academicYear: '1st Year',
      semester: 'Sem 1',
      subject: '',
      description: '',
      file: null,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Study Hub</h1>
          <p className="text-sm text-[#858398]">
            Preview, download, and share PDF notes, question papers, and lab manuals
          </p>
        </div>
        <button onClick={() => setUploadOpen(true)} className="cx-btn-primary">
          <Upload className="w-4 h-4" strokeWidth={1.5} />
          Upload PDF
        </button>
      </div>

      {/* Filters */}
      <div className="cx-card p-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#858398] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subject or title..."
            className="cx-input pl-9"
          />
        </div>
        <select value={type} onChange={(e) => setType(e.target.value)} className="cx-input" aria-label="Filter by resource type">
          {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={branch} onChange={(e) => setBranch(e.target.value)} className="cx-input" aria-label="Filter by branch">
          {BRANCHES.map((b) => <option key={b} value={b}>{b === 'All' ? 'All Branches' : b}</option>)}
        </select>
        <select value={year} onChange={(e) => setYear(e.target.value)} className="cx-input" aria-label="Filter by academic year">
          {YEARS.map((y) => <option key={y} value={y}>{y === 'All' ? 'All Years' : y}</option>)}
        </select>
      </div>

      {visibleResources.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No study resources found"
          description="Try adjusting your branch, year, or search filters."
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {visibleResources.map((res) => {
            const bookmarked = bookmarkedResourceIds.includes(res.id);
            return (
              <article key={res.id} className="cx-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] text-xs font-medium">
                        {res.type}
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-[#F8F7FC] dark:bg-[#13121D] text-[#858398] text-xs font-medium">
                        {res.branch} • {res.semester}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        toggleResourceBookmark(res.id);
                        addToast(bookmarked ? 'Removed bookmark' : 'Bookmarked resource');
                      }}
                      className={`p-1.5 rounded-lg transition-colors ${
                        bookmarked ? 'text-[#8064E9] bg-[#F0ECFF] dark:bg-[#8064E9]/20' : 'text-[#858398] hover:text-[#25233A]'
                      }`}
                      aria-label="Bookmark resource"
                    >
                      <Bookmark className="w-4 h-4" strokeWidth={1.5} fill={bookmarked ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <h2 className="text-base font-semibold mb-1">{res.title}</h2>
                  <p className="text-xs font-medium text-[#8064E9] mb-2">{res.subject}</p>
                  <p className="text-sm text-[#858398] mb-4">{res.description}</p>
                </div>

                <div className="pt-4 border-t border-[#25233A]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#858398]">
                    <p>By {res.uploaderName} • {res.uploadedAt}</p>
                    <p>{res.fileSizeKb} KB • {res.downloads} downloads</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setPreviewRes(res)}
                      className="cx-btn-secondary py-2 px-3 text-xs"
                    >
                      <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Preview
                    </button>
                    <a
                      href={res.fileUrl}
                      download={res.fileName}
                      onClick={() => incrementDownload(res.id)}
                      className="cx-btn-primary py-2 px-3 text-xs"
                    >
                      <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
                      Download
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* PDF Preview Modal */}
      <Modal
        open={Boolean(previewRes)}
        onClose={() => setPreviewRes(null)}
        title={previewRes?.title || 'PDF Preview'}
        maxWidth="max-w-4xl"
      >
        {previewRes && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#858398]">
              <span className="flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
                {previewRes.fileName} ({previewRes.fileSizeKb} KB)
              </span>
              <a
                href={previewRes.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#8064E9] font-medium hover:underline"
              >
                Open in new tab
              </a>
            </div>
            <iframe
              src={previewRes.fileUrl}
              title={previewRes.title}
              className="w-full h-[65vh] rounded-lg border border-[#25233A]/10 dark:border-white/10"
            />
          </div>
        )}
      </Modal>

      {/* Upload PDF Modal */}
      <Modal open={uploadOpen} onClose={() => setUploadOpen(false)} title="Upload Study PDF">
        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Resource Title</label>
            <input
              type="text"
              required
              value={uploadForm.title}
              onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
              placeholder="e.g. Computer Networks Unit 1-3 Notes"
              className="cx-input"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select
                value={uploadForm.type}
                onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value })}
                className="cx-input"
              >
                <option value="PDF Notes">PDF Notes</option>
                <option value="Question Papers">Question Papers</option>
                <option value="Lab Manuals">Lab Manuals</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Branch</label>
              <select
                value={uploadForm.branch}
                onChange={(e) => setUploadForm({ ...uploadForm, branch: e.target.value })}
                className="cx-input"
              >
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="ME">ME</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Academic Year</label>
              <select
                value={uploadForm.academicYear}
                onChange={(e) => setUploadForm({ ...uploadForm, academicYear: e.target.value })}
                className="cx-input"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Semester</label>
              <input
                type="text"
                required
                value={uploadForm.semester}
                onChange={(e) => setUploadForm({ ...uploadForm, semester: e.target.value })}
                placeholder="Sem 3"
                className="cx-input"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Subject</label>
            <input
              type="text"
              required
              value={uploadForm.subject}
              onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })}
              placeholder="e.g. Data Structures"
              className="cx-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Short Description</label>
            <textarea
              rows={2}
              required
              value={uploadForm.description}
              onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
              className="cx-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">PDF File (max 10 MB)</label>
            <input
              type="file"
              accept="application/pdf,.pdf"
              required
              onChange={(e) => setUploadForm({ ...uploadForm, file: e.target.files?.[0] || null })}
              className="block w-full text-xs text-[#858398]"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setUploadOpen(false)} className="cx-btn-secondary">
              Cancel
            </button>
            <button type="submit" className="cx-btn-primary">
              Submit PDF
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
