import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import EmptyState from '../components/ui/EmptyState';

const CATEGORIES = ['All', 'Technical', 'Cultural', 'Workshops', 'Seminars', 'Hackathons'];

export default function Events() {
  const { currentUser } = useAuth();
  const { events, registerForEvent, cancelEventRegistration } = useData();
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((ev) => {
      const matchCat = category === 'All' || ev.category === category;
      const matchSearch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        ev.organizer.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [events, search, category]);

  const handleToggle = (ev) => {
    try {
      if (ev.registeredUserIds.includes(currentUser.id)) {
        cancelEventRegistration(ev.id, currentUser.id);
        addToast(`Cancelled registration for ${ev.title}`, 'info');
      } else {
        registerForEvent(ev.id, currentUser.id);
        addToast(`Registered for ${ev.title}`);
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Campus Events</h1>
          <p className="text-sm text-[#858398]">
            Browse upcoming hackathons, workshops, seminars, and cultural events
          </p>
        </div>
        <Link to="/my-events" className="cx-btn-secondary">
          My Registered Events
        </Link>
      </div>

      {/* Filters */}
      <div className="cx-card p-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#858398] absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events or venues..."
            className="cx-input pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-[#8064E9] text-white'
                  : 'bg-[#F8F7FC] dark:bg-[#13121D] text-[#858398] hover:text-[#25233A] dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No matching events"
          description="Try clearing your search filter or switching to another category."
        />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((ev) => {
            const isRegistered = ev.registeredUserIds.includes(currentUser.id);
            const isFull = ev.registeredUserIds.length >= ev.capacity;
            return (
              <article key={ev.id} className="cx-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] text-xs font-medium">
                      {ev.category}
                    </span>
                    <span className="text-xs text-[#858398]">
                      {ev.registeredUserIds.length}/{ev.capacity} seats
                    </span>
                  </div>

                  <Link to={`/events/${ev.id}`} className="hover:text-[#8064E9] transition-colors">
                    <h2 className="text-base font-semibold mb-2">{ev.title}</h2>
                  </Link>
                  <p className="text-sm text-[#858398] line-clamp-2 mb-4">{ev.description}</p>

                  <div className="space-y-1.5 text-xs text-[#858398]">
                    <p className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{ev.date} • {ev.time}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{ev.venue}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>{ev.organizer}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#25233A]/10 dark:border-white/10 flex items-center gap-2">
                  <button
                    onClick={() => handleToggle(ev)}
                    disabled={!isRegistered && isFull}
                    className={`flex-1 ${isRegistered ? 'cx-btn-secondary' : 'cx-btn-primary'}`}
                  >
                    {isRegistered ? 'Cancel Registration' : isFull ? 'Full' : 'Register'}
                  </button>
                  <Link to={`/events/${ev.id}`} className="cx-btn-secondary">
                    Details
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
