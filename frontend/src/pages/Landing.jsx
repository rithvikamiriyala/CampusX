import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  BookOpen,
  FolderGit2,
  Briefcase,
  MessageSquare,
  Award,
  ArrowRight,
  Sun,
  Moon,
  CheckCircle2,
  Code2,
  Globe,
  Mail,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/ui/Modal';

const FEATURES = [
  {
    icon: Calendar,
    title: 'Campus Events',
    desc: 'Browse hackathons, workshops, seminars, and cultural fests with one-click seat reservation.',
  },
  {
    icon: BookOpen,
    title: 'Study Hub',
    desc: 'Preview and download verified PDF notes, lab manuals, and previous question papers by branch.',
  },
  {
    icon: FolderGit2,
    title: 'Project Collaboration',
    desc: 'Publish ideas, filter by tech stack, and assemble cross-branch student teams.',
  },
  {
    icon: Briefcase,
    title: 'Opportunity Hub',
    desc: 'Track verified internships, coding contests, and ambassador programs with deadline reminders.',
  },
  {
    icon: MessageSquare,
    title: 'Campus Community',
    desc: 'Ask academic questions, share project milestones, and learn together in a focused feed.',
  },
  {
    icon: Award,
    title: 'Student Portfolios',
    desc: 'Showcase technical skills, certifications, and GitHub links in one clean campus profile.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Create your student profile',
    desc: 'Sign up with your college email, choose your branch and year, and add your technical skills.',
  },
  {
    step: '02',
    title: 'Discover & collaborate',
    desc: 'Register for upcoming events, bookmark study PDFs, or request to join active student projects.',
  },
  {
    step: '03',
    title: 'Track your campus growth',
    desc: 'Stay on top of internship deadlines, community discussions, and notifications from one dashboard.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Finding past question papers and teammates for our semester hackathon used to take five different group chats. CampusX keeps everything organized.',
    name: 'Asha Sharma',
    meta: 'CSE • 3rd Year (Sample)',
  },
  {
    quote:
      'The Study Hub PDF previewer and project join requests saved our club hours of back-and-forth coordination.',
    name: 'Rohan Verma',
    meta: 'IT • 2nd Year (Sample)',
  },
];

export default function Landing() {
  const { dark, toggleTheme } = useTheme();
  const { currentUser } = useAuth();
  const [infoModal, setInfoModal] = useState(null);

  return (
    <div className="min-h-screen bg-[#F8F7FC] dark:bg-[#13121D] text-[#25233A] dark:text-[#F4F3FA]">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#1B1929]/90 backdrop-blur border-b border-[#25233A]/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="text-xl font-bold tracking-tight">
            Campus<span className="text-[#8064E9]">X</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#858398]">
            <a href="#features" className="hover:text-[#25233A] dark:hover:text-white transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[#25233A] dark:hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#community" className="hover:text-[#25233A] dark:hover:text-white transition-colors">
              Highlights
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-[#858398] hover:text-[#25233A] dark:hover:text-white hover:bg-[#F0ECFF] dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle color theme"
            >
              {dark ? <Sun className="w-4 h-4" strokeWidth={1.5} /> : <Moon className="w-4 h-4" strokeWidth={1.5} />}
            </button>
            {currentUser ? (
              <Link
                to={currentUser.role === 'ADMIN' ? '/admin' : '/dashboard'}
                className="cx-btn-primary"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-[#858398] hover:text-[#25233A] dark:hover:text-white px-3 py-2"
                >
                  Sign in
                </Link>
                <Link to="/register" className="cx-btn-primary">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 lg:pt-24 lg:pb-24 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#8064E9] mb-4">
            Your Campus. Your Community. Your Growth.
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.12] mb-6">
            Everything Your Campus Life Needs, In One Place.
          </h1>
          <p className="text-base sm:text-lg text-[#858398] leading-relaxed max-w-xl mb-8">
            Discover campus events, share and preview study PDFs, collaborate on
            student projects, and track internships from one focused workspace.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/register" className="cx-btn-primary px-6 py-3">
              Get Started
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
            <a href="#features" className="cx-btn-secondary px-6 py-3">
              Explore Campus
            </a>
          </div>
        </div>

        {/* Product preview card */}
        <div className="lg:col-span-5">
          <div className="cx-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#25233A]/10 dark:border-white/10 pb-3">
              <div>
                <p className="text-xs text-[#858398]">Student Workspace</p>
                <p className="text-sm font-semibold">Semester 5 Overview</p>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] text-xs font-medium">
                Active
              </span>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Innovation Challenge 2027</p>
                  <p className="text-xs text-[#858398]">Jan 18 • Main Auditorium</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Registered
                </span>
              </div>

              <div className="p-3 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Java Beginner Notes PDF</p>
                  <p className="text-xs text-[#858398]">Study Hub • 5 pages • 114 KB</p>
                </div>
                <span className="text-xs font-medium text-[#8064E9]">Ready</span>
              </div>

              <div className="p-3 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Attendance Sync App</p>
                  <p className="text-xs text-[#858398]">1 new teammate request</p>
                </div>
                <span className="text-xs font-medium text-[#858398]">Recruiting</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Stats */}
      <section className="border-y border-[#25233A]/10 dark:border-white/10 bg-white dark:bg-[#1B1929]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '1,200+', label: 'Active students (sample)' },
            { value: '45+', label: 'Campus events hosted' },
            { value: '320+', label: 'Shared study PDFs' },
            { value: '85+', label: 'Student project teams' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl sm:text-3xl font-semibold text-[#25233A] dark:text-white">
                {stat.value}
              </p>
              <p className="text-sm text-[#858398] mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#8064E9] mb-2">Platform modules</p>
          <h2 className="text-3xl font-semibold tracking-tight mb-3">
            Built for daily student workflows
          </h2>
          <p className="text-[#858398]">
            Every module connects cleanly so you can move from discovering an event to
            forming a project team and revising for exams.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="cx-card p-6">
              <div className="w-10 h-10 rounded-lg bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] flex items-center justify-center mb-4">
                <Icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-semibold mb-2">{title}</h3>
              <p className="text-sm text-[#858398] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="border-t border-[#25233A]/10 dark:border-white/10 bg-white dark:bg-[#1B1929]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-[#8064E9] mb-2">How it works</p>
            <h2 className="text-3xl font-semibold tracking-tight">
              From sign-up to shipping with your team
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10"
              >
                <span className="text-xs font-semibold text-[#8064E9]">{item.step}</span>
                <h3 className="text-base font-semibold mt-2 mb-2">{item.title}</h3>
                <p className="text-sm text-[#858398] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Highlights & Testimonials */}
      <section id="community" className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#8064E9] mb-2">Campus community</p>
          <h2 className="text-3xl font-semibold tracking-tight">
            Trusted by student builders and clubs
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="cx-card p-6 flex flex-col justify-between">
              <p className="text-sm leading-relaxed text-[#25233A] dark:text-[#F4F3FA] mb-6">
                "{t.quote}"
              </p>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-[#858398]">{t.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#25233A]/10 dark:border-white/10 bg-white dark:bg-[#1B1929]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-base font-bold">
              Campus<span className="text-[#8064E9]">X</span>
            </p>
            <p className="text-xs text-[#858398] mt-1">
              Your Campus. Your Community. Your Growth.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#858398]">
            <button onClick={() => setInfoModal('about')} className="hover:text-[#25233A] dark:hover:text-white">
              About
            </button>
            <button onClick={() => setInfoModal('contact')} className="hover:text-[#25233A] dark:hover:text-white">
              Contact
            </button>
            <button onClick={() => setInfoModal('privacy')} className="hover:text-[#25233A] dark:hover:text-white">
              Privacy Policy
            </button>
          </div>

          <div className="flex items-center gap-3 text-[#858398]">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-lg hover:bg-[#F0ECFF] dark:hover:bg-white/10">
              <Code2 className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-lg hover:bg-[#F0ECFF] dark:hover:bg-white/10">
              <Globe className="w-4 h-4" strokeWidth={1.5} />
            </a>
            <a href="mailto:hello@campusx.edu" aria-label="Email CampusX" className="p-2 rounded-lg hover:bg-[#F0ECFF] dark:hover:bg-white/10">
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </footer>

      <Modal
        open={Boolean(infoModal)}
        onClose={() => setInfoModal(null)}
        title={
          infoModal === 'about'
            ? 'About CampusX'
            : infoModal === 'contact'
            ? 'Contact CampusX'
            : 'Privacy Policy'
        }
      >
        {infoModal === 'about' && (
          <p className="text-sm text-[#858398] leading-relaxed">
            CampusX is a smart campus community and student productivity platform built
            to unify events, study resources, project collaboration, and opportunities.
          </p>
        )}
        {infoModal === 'contact' && (
          <p className="text-sm text-[#858398] leading-relaxed">
            Reach the CampusX student coordinator team at{' '}
            <span className="text-[#8064E9] font-medium">hello@campusx.edu</span>.
          </p>
        )}
        {infoModal === 'privacy' && (
          <p className="text-sm text-[#858398] leading-relaxed">
            Student profiles, event registrations, and uploaded study materials are visible
            only within the CampusX workspace. Passwords are hashed and never stored in plain text.
          </p>
        )}
      </Modal>
    </div>
  );
}
